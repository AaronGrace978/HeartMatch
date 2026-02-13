// HeartMatch Backend Server
// Proxies requests to Ollama Cloud to avoid CORS issues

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
