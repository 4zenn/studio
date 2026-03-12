'use server';
/**
 * @fileOverview Provides a Genkit flow for summarizing a 7-day weather forecast.
 *
 * - getWeatherInsightSummary - A function that generates a natural language summary of the week's weather.
 * - WeatherInsightSummaryInput - The input type for the getWeatherInsightSummary function.
 * - WeatherInsightSummaryOutput - The return type for the getWeatherInsightSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyForecastSchema = z.object({
  date: z.string().describe('The date of the forecast in YYYY-MM-DD format.'),
  highTemp: z.number().describe('The highest temperature for the day in Fahrenheit.'),
  lowTemp: z.number().describe('The lowest temperature for the day in Fahrenheit.'),
  conditions: z.string().describe('A brief description of the weather conditions (e.g., "Sunny", "Partly Cloudy", "Rainy").'),
  precipitationChance: z.number().describe('The chance of precipitation for the day as a percentage (0-100).'),
});

const WeatherInsightSummaryInputSchema = z.object({
  city: z.string().describe('The name of the city for which the forecast is provided.'),
  country: z.string().describe('The country where the city is located.'),
  forecast: z.array(DailyForecastSchema).describe('An array of daily weather forecasts for the week.'),
});
export type WeatherInsightSummaryInput = z.infer<typeof WeatherInsightSummaryInputSchema>;

const WeatherInsightSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise, natural language summary of the week\'s weather trends and notable events.'),
});
export type WeatherInsightSummaryOutput = z.infer<typeof WeatherInsightSummaryOutputSchema>;

export async function getWeatherInsightSummary(
  input: WeatherInsightSummaryInput
): Promise<WeatherInsightSummaryOutput> {
  return weatherInsightSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weatherInsightSummaryPrompt',
  input: {schema: WeatherInsightSummaryInputSchema},
  output: {schema: WeatherInsightSummaryOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing weather forecasts.

Your task is to provide a concise, natural language summary of the upcoming 7-day weather trends and notable events for {{city}}, {{country}}.
Highlight key changes in temperature, precipitation, and general conditions over the week. Identify any significant weather events like prolonged rain, heatwaves, or clear skies.

Here is the 7-day forecast:

{{#each forecast}}
Date: {{{date}}}
High: {{{highTemp}}}°F
Low: {{{lowTemp}}}°F
Conditions: {{{conditions}}}
Precipitation Chance: {{{precipitationChance}}}%

{{/each}}

Provide the summary in the 'summary' field of the output.`,
});

const weatherInsightSummaryFlow = ai.defineFlow(
  {
    name: 'weatherInsightSummaryFlow',
    inputSchema: WeatherInsightSummaryInputSchema,
    outputSchema: WeatherInsightSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
