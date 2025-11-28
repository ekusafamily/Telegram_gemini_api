import 'dotenv/config';
import { Telegraf } from 'telegraf';
import { GoogleGenerativeAI } from '@google/generative-ai';

// 1. Validate Config
if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.GEMINI_API_KEY) {
  console.error('Error: Please set TELEGRAM_BOT_TOKEN and GEMINI_API_KEY in a .env file');
  process.exit(1);
}

// 2. Initialize Services
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- KEY FIX: Use the current 2025 model ---
// Older models like 1.0 and 1.5 have been deprecated/moved.
// 'gemini-2.5-flash' is the current standard for speed and free tier access.
const MODEL_NAME = 'gemini-2.5-flash'; 
const model = genAI.getGenerativeModel({ model: MODEL_NAME });

// 3. Session Management (Simple In-Memory)
const sessions = {};

const getSession = (chatId) => {
  if (!sessions[chatId]) {
    sessions[chatId] = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: 'You are a helpful AI assistant on Telegram. Keep your answers concise.' }],
        },
        {
          role: 'model',
          parts: [{ text: 'Understood. I will be helpful and concise.' }],
        },
      ],
    });
  }
  return sessions[chatId];
};

// 4. Bot Commands
bot.start((ctx) => {
  delete sessions[ctx.chat.id];
  ctx.reply(`👋 Hello! I am Jarvis.An AI Created by my maker Brian Ireri.\n\nHow can i help you today!`);
});

bot.command('clear', (ctx) => {
  delete sessions[ctx.chat.id];
  ctx.reply('szConversation history cleared.');
});

// 5. Message Handler
bot.on('text', async (ctx) => {
  const chatId = ctx.chat.id;
  const userMessage = ctx.message.text;

  console.log(`[${ctx.from.first_name}]: ${userMessage}`);

  try {
    await ctx.sendChatAction('typing');

    const chatSession = getSession(chatId);
    const result = await chatSession.sendMessage(userMessage);
    const responseText = result.response.text();

    // Split long messages (Telegram limit is 4096 chars)
    if (responseText.length > 4000) {
      const chunks = responseText.match(/.{1,4000}/g);
      for (const chunk of chunks) {
        await ctx.reply(chunk);
      }
    } else {
      try {
        await ctx.replyWithMarkdown(responseText);
      } catch (e) {
        await ctx.reply(responseText); // Fallback if markdown parsing fails
      }
    }

  } catch (error) {
    console.error('Gemini Error:', error);
    
    // Detailed error messaging for debugging
    if (error.message.includes('404') || error.message.includes('not found')) {
      ctx.reply(`❌ Error: The model '${MODEL_NAME}' is not currently available with your API key. You might need to enable billing or check available models in Google AI Studio.`);
    } else {
      ctx.reply('❌ Sorry, I had trouble connecting to the AI.');
    }
  }
});

// 6. Launch Bot
bot.launch(() => {
  console.log(`🚀 Bot is running with model: ${MODEL_NAME}`);
});

// Graceful Stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
