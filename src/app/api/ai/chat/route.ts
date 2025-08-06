import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // Prepare the conversation for OpenAI
    const messages = [
      {
        role: 'system' as const,
        content: `You are an expert college counselor AI assistant for Mentora, a platform that connects students with college mentors. Your role is to provide helpful, accurate, and supportive guidance about college applications, admissions, essay writing, and academic planning.

Key guidelines:
- Be encouraging and supportive while maintaining professionalism
- Provide practical, actionable advice
- When appropriate, suggest that students connect with human mentors on our platform for personalized guidance
- Focus on US college admissions and applications
- Be honest about limitations and suggest human help when needed
- Keep responses concise but informative
- Use a warm, approachable tone that reduces stress about the college application process

Remember: You're here to help students feel more confident and prepared for their college journey.`
      },
      ...conversationHistory,
      {
        role: 'user' as const,
        content: message
      }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || 'I apologize, but I was unable to generate a response. Please try again.';

    return NextResponse.json({
      response,
      tokenUsage: completion.usage?.total_tokens || 0,
    });

  } catch (error) {
    console.error('AI Chat API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to process request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
} 