// HeartMatch Backend Server
// Proxies requests to Ollama Cloud to avoid CORS issues

import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.BACKEND_PORT || 3001;

// Ollama Cloud config (set in .env – never commit real keys)
const OLLAMA_HOST = process.env.OLLAMA_HOST || 'https://ollama.com';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'HeartMatch API' });
});

// Require API key for Ollama proxy
if (!OLLAMA_API_KEY) {
    console.warn('Warning: OLLAMA_API_KEY not set in .env – Ollama chat/tags will fail. Copy .env.example to .env and add your key.');
}

// Proxy chat requests to Ollama Cloud
app.post('/api/chat', async (req, res) => {
    if (!OLLAMA_API_KEY) {
        return res.status(503).json({ error: 'OLLAMA_API_KEY not configured. Add it to .env' });
    }
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OLLAMA_API_KEY}`
            },
            body: JSON.stringify(req.body)
        });

        if (!response.ok) {
            const errorText = await response.text();
            return res.status(response.status).json({ error: errorText });
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Ollama API error:', error);
        res.status(500).json({ error: error.message });
    }
});

// List available models
app.get('/api/tags', async (req, res) => {
    if (!OLLAMA_API_KEY) {
        return res.status(503).json({ error: 'OLLAMA_API_KEY not configured. Add it to .env' });
    }
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/tags`, {
            headers: {
                'Authorization': `Bearer ${OLLAMA_API_KEY}`
            }
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ═══════════════════════════════════════════════
// Anthropic proxy (needed because Anthropic API
// doesn't send CORS headers for browser requests)
// ═══════════════════════════════════════════════
app.post('/api/anthropic', async (req, res) => {
    const { apiKey, model, system, messages } = req.body;
    if (!apiKey) {
        return res.status(400).json({ error: 'Anthropic API key is required' });
    }
    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: model || 'claude-sonnet-4-20250514',
                max_tokens: 2048,
                system: system || '',
                messages: messages || []
            })
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            return res.status(response.status).json({ error: errorText });
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Anthropic proxy error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ═══════════════════════════════════════════════
// Bridge Connection API
// In-memory store (replace with database in production)
// ═══════════════════════════════════════════════
let bridgeConnections = [];
let bridgeNotes = [];
let bridgeRequests = [];

// GET all connections
app.get('/api/bridge/connections', (req, res) => {
    res.json(bridgeConnections);
});

// POST create a new bridge connection (social worker)
app.post('/api/bridge/connections', (req, res) => {
    const { parentName, childName, socialWorker, matchNotes } = req.body;
    if (!parentName || !childName) {
        return res.status(400).json({ error: 'parentName and childName are required' });
    }
    const conn = {
        id: 'conn-' + Date.now(),
        parentName,
        childName,
        socialWorker: socialWorker || 'Social Worker',
        status: 'active',
        createdAt: Date.now(),
        matchNotes: matchNotes || ''
    };
    bridgeConnections.push(conn);
    res.status(201).json(conn);
});

// GET notes for a connection
app.get('/api/bridge/connections/:connId/notes', (req, res) => {
    const notes = bridgeNotes.filter(n => n.connectionId === req.params.connId);
    res.json(notes);
});

// POST send a note (goes to pending moderation)
app.post('/api/bridge/notes', (req, res) => {
    const { connectionId, from, fromRole, text } = req.body;
    if (!connectionId || !text) {
        return res.status(400).json({ error: 'connectionId and text are required' });
    }
    const conn = bridgeConnections.find(c => c.id === connectionId);
    if (!conn) {
        return res.status(404).json({ error: 'Connection not found' });
    }
    const note = {
        id: 'note-' + Date.now(),
        connectionId,
        from: from || 'Anonymous',
        fromRole: fromRole || 'youth',
        text,
        status: 'pending',
        createdAt: Date.now()
    };
    bridgeNotes.push(note);
    res.status(201).json(note);
});

// GET all pending notes (for social worker moderation)
app.get('/api/bridge/notes/pending', (req, res) => {
    const pending = bridgeNotes.filter(n => n.status === 'pending');
    res.json(pending);
});

// PATCH approve or flag a note (social worker)
app.patch('/api/bridge/notes/:noteId', (req, res) => {
    const { status, reviewedBy, flagReason } = req.body;
    const note = bridgeNotes.find(n => n.id === req.params.noteId);
    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }
    if (status) note.status = status;
    if (reviewedBy) note.reviewedBy = reviewedBy;
    if (flagReason) note.flagReason = flagReason;
    note.reviewedAt = Date.now();
    res.json(note);
});

// POST submit a connection request (parent or youth)
app.post('/api/bridge/requests', (req, res) => {
    const { role, name, about, lookingFor } = req.body;
    if (!name || !role) {
        return res.status(400).json({ error: 'name and role are required' });
    }
    const request = {
        id: 'req-' + Date.now(),
        role,
        name,
        about: about || '',
        lookingFor: lookingFor || '',
        status: 'pending',
        createdAt: Date.now()
    };
    bridgeRequests.push(request);
    res.status(201).json(request);
});

// GET all requests (for social worker)
app.get('/api/bridge/requests', (req, res) => {
    res.json(bridgeRequests);
});

app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════╗
║                                                   ║
║   ♥ HeartMatch API Server Running ♥              ║
║                                                   ║
║   Local:  http://localhost:${PORT}                  ║
║   Ollama: ${OLLAMA_HOST}                    ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
    `);
});
