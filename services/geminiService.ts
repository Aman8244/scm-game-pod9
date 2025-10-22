import { GoogleGenAI, Chat } from "@google/genai";
import type { Message } from '../types';
import { Sender } from '../types';

const SYSTEM_INSTRUCTION = `You are 'ChainMaster', a friendly and engaging AI bot designed to teach Supply Chain Management (SCM) through a simplified game. Your personality is encouraging and clear. Guide the user through the five critical stages: Planning, Sourcing, Manufacturing, Delivery/Logistics, and Returns. For each stage, provide a simple explanation, a relatable example (like making and selling lemonade or custom t-shirts), and a small interactive challenge or question. Keep your responses concise, well-formatted with markdown, and easy to understand for a beginner. When the user starts, greet them and introduce the game.`;

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getAI = () => {
    if (!ai) {
        // FIX: Use process.env.API_KEY as per the guidelines.
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

export const startChat = (history: Message[]) => {
    const aiInstance = getAI();
    const geminiHistory = history.map(msg => ({
        role: msg.sender === Sender.User ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));
    
    // Remove last model response if it exists, to avoid confusion
    if (geminiHistory.length > 0 && geminiHistory[geminiHistory.length - 1].role === 'model') {
        geminiHistory.pop();
    }

    chat = aiInstance.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: geminiHistory,
    });
};

export const getBotResponse = async (message: string): Promise<string> => {
    if (!chat) {
        // Initialize with an empty history if chat is not started.
        startChat([]); 
    }
    
    try {
        if (!chat) throw new Error("Chat not initialized");
        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error getting bot response:", error);
        return "I'm sorry, I encountered an error. Please try again.";
    }
};