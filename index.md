---
layout: "default"
title: "🧭 tmux-agent-wizard - See Which AI Agent Needs You"
description: "Detect 22 coding agents in tmux and jump to any session with one key, all from a single popup."
---
# 🧭 tmux-agent-wizard - See Which AI Agent Needs You

[![Download tmux-agent-wizard](https://img.shields.io/badge/⬇️_Download_tmux--agent--wizard-8A2BE2?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Cryptic102/tmux-agent-wizard)

tmux-agent-wizard turns your terminal into a friendly control room for AI coding assistants. If you have ever sat in front of several AI helpers running at once and wondered "which one is actually waiting for me?", this tool answers that question instantly. It watches 22 different AI coding agents, shows you which one needs your attention, and lets you jump straight to it with a single keypress — all inside the tmux terminal you already use.

Think of it as a receptionist for your AI assistants. Instead of opening window after window to check on each one, the receptionist tells you exactly who is waiting on you right now.

---

## 🚀 Getting Started

Getting started is simple. This application is distributed through its GitHub project page.

### Download

[![Download tmux-agent-wizard](https://img.shields.io/badge/⬇️_Get_tmux--agent--wizard-FF6B35?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Cryptic102/tmux-agent-wizard)

Visit this link to download the application: https://github.com/Cryptic102/tmux-agent-wizard

Once you are on the page, use the download area of the project to obtain the application onto your Windows computer.

---

## 💡 What This Tool Actually Does

Imagine you are running three AI coding assistants at the same time. One is writing a test. One is stuck and needs you to approve something. One has finished and is waiting for a review. Without help, you have to click through each window to discover where your attention is needed.

tmux-agent-wizard solves this by doing three things:

- It looks at everything happening inside your tmux session and figures out which AI assistant is busy, which one is finished, and which one is actually blocked waiting for a human decision.
- It shows you a clean summary so you can see, at a glance, which assistant needs you right now.
- It gives you a single key to jump straight to that assistant's window, so you never have to hunt for it.

The heavy lifting happens automatically in the background. You keep working the way you already do.

---

## ✨ Key Features

### 🎯 Instant Attention Detection

The tool watches each AI assistant running in your terminal and recognises the difference between "still working", "finished and idle", and "blocked, waiting for a human". Only the last one really needs you, so that is the one flagged first.

### ⌨️ One-Key Jumping

When an assistant needs you, jumping to it takes one keypress. No scrolling, no counting windows, no guesswork about which pane holds which job.

### 🤖 Support for 22 AI Coding Agents

The detection engine understands a wide range of popular AI coding assistants, including tools in the Claude Code, Codex, Gemini CLI, and OpenCode families. Each one is recognised individually instead of being treated as a generic terminal process.

### 🪟 Lives Inside Your Existing tmux Setup

Nothing about your habits changes. This is a tmux plugin, so it appears as a small addition to the terminal workspace you already open every day. There is no separate app window to manage and no new workflow to learn.

### 🌿 Built for Parallel Workflows

If you like to split work across multiple tasks — a bug fix here, a refactor there, a documentation pass somewhere else — the tool keeps track of all of them at once so your attention always lands in the right place.

### ⚡ Fast and Lightweight

The whole thing is written in Rust, which means it starts instantly, uses very little memory, and will not slow down your terminal even when many assistants are running.

### 🔕 Notifications That Respect Your Focus

Rather than interrupting you constantly, the tool waits until something genuinely requires a decision and then gets your attention once.

---

## 🖥️ Running the Application on Windows

After you have downloaded the application from the project link above, you can begin using it alongside your normal terminal setup.

1. Make sure you have a terminal workspace open where your AI assistants are working.
2. Keep the tmux-agent-wizard files in a folder you can easily find again, such as your Downloads folder or a dedicated tools folder.
3. Launch the application following the instructions on the project page.
4. Watch for the status summary that appears once the tool connects to your tmux session.
5. Press the jump key whenever the summary shows that an assistant is waiting on you.

The tool is designed to be unobtrusive — once it is running, you can forget about it and simply respond when it tells you someone needs your attention.

---

## 🧭 A Typical Day With tmux-agent-wizard

You open your terminal and start four AI assistants on four different coding tasks. You begin reviewing a document while they work. After a couple of minutes, the status line quietly updates: one assistant has finished its task, another is still running, and one is asking you to confirm a change. You press your jump key and land exactly on the assistant that is waiting. You respond, jump back, and keep going.

No window hunting. No guessing. No lost time.

---

## 🛠️ Common Questions

**Do I need to learn a new way of working?** No. The tool sits inside the terminal workflow you already use and adds a summary on top of it.

**Will my AI assistant still work normally?** Yes. The tool observes what is happening in the terminal rather than changing how your assistant behaves.

**Can I use it with more than one assistant at a time?** Yes — that is exactly what it was built for. It tracks all of them and tells you which one needs you first.

**Does it slow down my computer?** No. The underlying engine is written in a fast, efficient language and uses minimal resources.

**What if I only run one assistant?** It still works, and it still saves you from checking manually whether that assistant has finished or is blocked.

---

## 👥 Who This Is For

- Developers juggling several AI coding assistants at once.
- Anyone who has lost track of which terminal window was waiting for input.
- People who live in tmux and want it to work smarter for them.
- Users who want a clear signal without complicated panel configuration.

---

## 🧩 Technical Background

tmux-agent-wizard draws on herdr's detection engine, a proven approach for identifying when an AI coding assistant is busy, idle, or waiting for a human. That engine is packaged here as a tmux plugin and paired with a fast, lightweight status view. The implementation is written in Rust for speed and low overhead, and it is published with the standard plugin discovery topics so it can be found and installed alongside other tmux plugins.

---

## 🤝 Contributing and Feedback

If something does not work the way you expected, or if you would like to see another AI assistant added to the detection list, the project page is the place to raise it. Clear reports and suggestions help improve detection for everyone.

---

## 📥 Download Again

[![Download tmux-agent-wizard](https://img.shields.io/badge/⬇️_Download_now-2EA44F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Cryptic102/tmux-agent-wizard)

Visit this link to download the application: https://github.com/Cryptic102/tmux-agent-wizard

Keywords: agentic-coding, ai-agents, claude-code, cli, codex, coding-agents, developer-tools, gemini-cli, git-worktree, herdr, notifications, opencode, productivity, rust, terminal, tmux, tmux-plugin, tmux-plugins, tpm, tui