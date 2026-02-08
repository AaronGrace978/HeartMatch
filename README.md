# HeartMatch

**AI Companion for Foster Care Youth, Families & Social Workers**

Built by someone who lived it. 14 placements. Because the system forgets you, but HeartMatch never will.

---

## Quick Start

1. **Copy environment config** (required for AI chat):
   ```bash
   copy .env.example .env
   ```
   Edit `.env` and add your [Ollama Cloud](https://ollama.com) API key. Never commit `.env` to git.

2. **Double-click `Run HeartMatch.bat`** or `HeartMatch.bat`

   Or from command line:
   ```bash
   npm install
   npm run dev
   ```

3. Open **http://localhost:5173**

---

## What is HeartMatch?

HeartMatch connects:
- **Foster Youth** (ages 14-24) with resources, life skills, and emotional support
- **Prospective Foster/Adoptive Parents** with children who need homes
- **Social Workers** with tools to better serve their caseloads

### Features

- **Chat with Heart** - AI companion powered by Ollama Cloud
- **All 50 US States** - Laws, rights, programs, and resources
- **International Laws** - UN, UK, Canada, Australia, EU, and more
- **Life Skills** - Banking, housing, jobs, healthcare, education
- **Inner Voice** - Guided healing from internalized messages
- **Family Match** - Connect families with children
- **Social Worker Tools** - Timelines, resources, documentation

---

## Files

| File | Purpose |
|------|---------|
| `Run HeartMatch.bat` | Start the app (recommended) |
| `HeartMatch.bat` | Same as above |
| `launcher.bat` | Menu with options |
| `Install.bat` | Install dependencies |
| `Build Desktop App.bat` | Build native Windows app |
| `Crisis Help.bat` | Crisis hotlines |

---

## Tech Stack

- **Frontend**: Vite + Vanilla JS
- **Backend**: Express.js (proxy server)
- **AI**: Ollama Cloud API
- **Desktop**: Tauri (optional)

---

## Project Structure

```
HeartMatch/
├── Run HeartMatch.bat      # Start app
├── server.js               # Backend proxy (port 3001)
├── index.html              # Main page
├── src/
│   ├── main.js            # App logic
│   ├── styles.css         # Themes & styles
│   └── data/
│       └── laws.js        # 50 states + international laws
└── src-tauri/             # Desktop app (optional)
```

---

## Crisis Resources

**Always available** - call or text anytime:

- **988** - Suicide & Crisis Lifeline
- **1-800-344-6000** - Foster Youth Hotline
- **Text HOME to 741741** - Crisis Text Line
- **1-800-786-2929** - Runaway Safeline

---

## API

HeartMatch uses [Ollama Cloud](https://docs.ollama.com/cloud) for AI. Models available:
- `gpt-oss:20b` (fast, default)
- `qwen3-vl:235b` (most capable)
- And many more in Settings

---

**You are not a burden. Your needs matter.**

*HeartMatch - Connecting hearts with the support they deserve.*
