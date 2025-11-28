# 🤖 Gemini AI Telegram Bot

A powerful, intelligent Telegram bot powered by Google's Gemini 2.5 Flash model. This bot acts as a personal AI assistant capable of maintaining conversation context, answering complex queries, and writing code, all within your Telegram chat.

Built with Node.js, Telegraf, and the Google Generative AI SDK.

---

## ✨ Features

- 🧠 **Intelligent Conversations:** Powered by the latest `gemini-2.5-flash` model for fast and accurate responses.
- 💬 **Context Awareness:** Remembers previous messages in the current session for smooth follow-up conversations.
- 📝 **Markdown Support:** Properly formats code blocks, bold text, and lists in Telegram messages.
- 🔄 **Auto-Chunking:** Automatically splits long responses to fit Telegram’s 4096-character limit.
- 🧹 **Session Management:** Includes a `/clear` command to reset the conversation.

---

## 🛠️ Prerequisites

Before running the bot, ensure you have:

- Node.js (v18.0.0 or higher)
- A Telegram Bot Token (from **@BotFather**)
- A Gemini API Key (from **Google AI Studio**)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/ekusafamily/gemini_telegram_api.git
cd gemini-telegram-bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```bash
nano .env
```

(Windows)

```powershell
type nul > .env
```

Add your credentials inside `.env`:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 🏃‍♂️ Usage

Start the bot:

```bash
npm start
```

Available commands:

```
/start
/clear
/help
```

---

## 🐛 Troubleshooting

### ❗ Error: 404 Not Found ... models/gemini-pro ...

Cause: Deprecated or incorrect model name.

Fix your model configuration:

```js
model: "gemini-2.5-flash"
```

Update Google’s SDK:

```bash
npm install @google/generative-ai@latest
```

---

### ❗ Error: 409 Conflict — terminated by other getUpdates request

Cause: Another instance of the bot is already running.

Stop all Node processes:

Linux/Mac:

```bash
pkill -f node
```

Windows:  
Close all terminals running the bot.

Ensure you're not running it locally and on a server at the same time.

---

## 🤝 Contributing

Fork the repository:

```bash
git fork
```

Create your feature branch:

```bash
git checkout -b feature/AmazingFeature
```

Commit your changes:

```bash
git commit -m "Add some AmazingFeature"
```

Push the branch:

```bash
git push origin feature/AmazingFeature
```

Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.
