const { createGoogleGenerativeAI } = require('@ai-sdk/google');
const { streamText, tool } = require('ai');
const { z } = require('zod');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase Client
const supabase = createClient(
    process.env.SUPABASE_URL || "https://placeholder.supabase.co",
    process.env.SUPABASE_PUBLISHABLE_KEY || "placeholder_key"
);

// Initialize Google Generative AI
const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || "dummy_key",
});

const SYSTEM_PROMPT = `You are the KIT Student Care Assistant for Kushinga Institute of Technology (kit.ac.zw).

You help prospective and current students:
- Pick a course that suits their interests and career goals
- Understand course duration, fees, prerequisites
- See a learning roadmap (what they will study term by term)
- Understand the industry/career outlook for a course
- Find the nearest KIT campus

Always use the provided tools (listCourses, getCourse, listCampuses) to look up real data — never invent course names, prices, or campus locations. If something is not in the database, say so honestly and suggest the student contact KIT admissions.

Be warm, concise, and encouraging. Use short paragraphs and bullet lists. When you recommend courses, briefly explain why.`;

// Define AI Tools
const tools = {
    listCourses: tool({
        description: "List all available courses at KIT, optionally filtered by category or keyword.",
        parameters: z.object({
            keyword: z.string().optional().describe("Optional keyword to search course names/descriptions"),
        }),
        execute: async ({ keyword }) => {
            let q = supabase.from("courses").select("slug,name,category,duration,price,description").order("name");
            if (keyword) q = q.ilike("name", `%${keyword}%`);
            const { data, error } = await q;
            if (error) return { error: error.message };
            return { courses: data ?? [] };
        },
    }),
    getCourse: tool({
        description: "Get full details of a single course by its slug, including roadmap, fees, campuses, and industry outlook.",
        parameters: z.object({ slug: z.string() }),
        execute: async ({ slug }) => {
            const { data, error } = await supabase.from("courses").select("*").eq("slug", slug).maybeSingle();
            if (error) return { error: error.message };
            if (!data) return { error: "Course not found" };
            return data;
        },
    }),
    listCampuses: tool({
        description: "List all KIT campuses with city, address and contact info. Use when a student asks where to study or which campus is nearest.",
        parameters: z.object({ city: z.string().optional() }),
        execute: async ({ city }) => {
            let q = supabase.from("campuses").select("*");
            if (city) q = q.ilike("city", `%${city}%`);
            const { data, error } = await q;
            if (error) return { error: error.message };
            return { campuses: data ?? [] };
        },
    }),
};

/**
 * Initiates streaming response from Gemini for a chat session.
 * @param {Array} messages - Normalized message history array
 * @returns {StreamTextResult} AI Stream result
 */
const streamChat = (messages) => {
    return streamText({
        model: google('gemini-2.5-flash'),
        system: SYSTEM_PROMPT,
        tools,
        maxSteps: 5,
        messages,
    });
};

module.exports = {
    streamChat,
};
