# Day 01: GenAI Environment Setup

**Date:** Saturday, August 8, 2026
**Time:** 8:00 PM – 9:00 PM (IST)
**Session link:** https://teams.live.com/meet/9372379829086?p=49TlwioXHWnPIKboHS

---

## What this session covers

Getting everyone to a working, AI-integrated coding setup before we build anything real. By the end of this session you'll have:

1. VS Code installed
2. GitHub Copilot integrated as an AI pair-programmer
3. Claude (and optionally other models) integrated alongside Copilot
4. A first project created in VS Code
5. Watched several small apps get built live, purely from prompts — no hand-written code

---

## Part 1: Installing VS Code

VS Code is a free, cross-platform code editor — not to be confused with the full Visual Studio IDE (Windows-only, much heavier).

**Download:** https://code.visualstudio.com/download

- **Windows:** run the `.exe` installer, accept defaults, check "Add to PATH" if offered.
- **macOS:** unzip and drag `Visual Studio Code.app` into `Applications`.
- **Linux:** use the `.deb`/`.rpm` package, or `sudo snap install --classic code` on Ubuntu.

Confirm VS Code opens — that's the only checkpoint before Part 2.

---

## Part 2: Integrating GitHub Copilot

1. Open Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`) → search **"GitHub Copilot"** → Install (this pulls in **Copilot Chat** too).
2. Click **Sign in to GitHub** and authorize in the browser tab that opens.
3. Need access? Free individual tier: https://github.com/settings/copilot · Students/OSS maintainers: https://education.github.com/pack
4. Test it: type `# function that reverses a string` in any file and wait for a greyed-out suggestion, then press `Tab` to accept.

---

## Part 3: Integrating Claude (and other models)

**Claude Code (recommended):**
1. Extensions → search **"Claude Code"** → Install.
2. Sign in with your Claude.ai account or an API key from https://console.anthropic.com.
3. Open the Claude Code panel from the sidebar — a full agentic assistant that can read, edit, and run code across your project.

**Copilot Chat's model picker:** open Copilot Chat → click the model dropdown at the bottom of the chat box → switch between available models (Claude, GPT-family, Gemini, etc.), depending on your Copilot plan.

**Other providers:** OpenAI, Gemini, and open-source models (via Continue.dev, etc.) each have their own VS Code extension — same install → sign in pattern as above.

---

## Part 4: Creating a project in VS Code

1. Create/pick a folder, e.g. `genai-setup-day`.
2. **File → Open Folder...** and select it — that folder is now your VS Code "project."
3. Open the integrated terminal (`` Ctrl+` ``) — it runs inside your project folder by default.

That's it — no separate "create project" wizard needed.

---

## Part 5: Live build — prompts, not code

We don't write code by hand today — we write prompts and watch an AI model turn them into small working apps live. See [`prompts.md`](prompts.md) for the exact prompts run in order, plus what to watch for while each one runs.

---

## Recap / key takeaways

- VS Code is the shared editor for the whole series — everything else installs on top of it.
- Copilot and Claude Code both install as VS Code extensions, authenticated via GitHub / Anthropic accounts, and can run side by side.
- You're not locked into one model — the Copilot Chat model picker and dedicated extensions both let you bring in multiple providers.
- A VS Code "project" is just an opened folder.
- A good live prompt states what to build, how it should behave, and what "done" looks like.

## What's next

Day 02 picks up from a working environment — see the repo README for the running session list.
