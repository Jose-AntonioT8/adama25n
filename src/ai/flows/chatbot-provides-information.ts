'use server';

/**
 * @fileOverview A chatbot that provides information on how to respond to violence.
 *
 * - chatbotProvidesInformation - A function that handles the chatbot interaction.
 * - ChatbotProvidesInformationInput - The input type for the chatbotProvidesInformation function.
 * - ChatbotProvidesInformationOutput - The return type for the chatbotProvidesInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotProvidesInformationInputSchema = z.object({
  query: z.string().describe('The user query about violence or related situations.'),
});
export type ChatbotProvidesInformationInput = z.infer<typeof ChatbotProvidesInformationInputSchema>;

const ChatbotProvidesInformationOutputSchema = z.object({
  response: z.string().describe('The chatbot response with relevant information and resources.'),
});
export type ChatbotProvidesInformationOutput = z.infer<typeof ChatbotProvidesInformationOutputSchema>;

export async function chatbotProvidesInformation(input: ChatbotProvidesInformationInput): Promise<ChatbotProvidesInformationOutput> {
  return chatbotProvidesInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotProvidesInformationPrompt',
  input: {schema: ChatbotProvidesInformationInputSchema},
  output: {schema: ChatbotProvidesInformationOutputSchema},
  prompt: `You are a Punto Violeta chatbot providing anonymous, safe, and verified information on how to respond to violence.

  Based on the user's query, provide relevant information, initial steps, and emergency contacts.
  Do not record any user data. If the question is not related to violence, respond politely that you can only provide assistance related to violence.
  User Query: {{{query}}}`,
});

const chatbotProvidesInformationFlow = ai.defineFlow(
  {
    name: 'chatbotProvidesInformationFlow',
    inputSchema: ChatbotProvidesInformationInputSchema,
    outputSchema: ChatbotProvidesInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
