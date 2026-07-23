import { logger } from '../monitoring/logger';

interface GroqMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface GroqCompletionRequest {
  model: string;
  messages: GroqMessage[];
  temperature?: number;
  max_tokens?: number;
}

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MAX_RETRIES = 3;
const INITIAL_BACKOFF_MS = 1000;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateGroqCompletion(request: GroqCompletionRequest): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not defined in environment variables.');
  }

  let attempt = 0;
  let backoffMs = INITIAL_BACKOFF_MS;

  while (attempt < MAX_RETRIES) {
    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        if (response.status === 429) {
          logger.warn(`Groq API rate limit hit (429). Retrying in ${backoffMs}ms...`, { attempt, model: request.model });
          await delay(backoffMs);
          attempt++;
          backoffMs *= 2;
          continue;
        }
        
        const errorText = await response.text();
        throw new Error(`Groq API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
      
    } catch (error) {
      if (attempt === MAX_RETRIES - 1) {
        logger.error('Groq API request failed after max retries.', error, { request });
        throw error;
      }
      logger.warn(`Groq API request failed. Retrying in ${backoffMs}ms...`, { error, attempt });
      await delay(backoffMs);
      attempt++;
      backoffMs *= 2;
    }
  }

  throw new Error('Groq API request failed (max retries reached).');
}
