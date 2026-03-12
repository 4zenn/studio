# zol-weatherize ☀️🌧️

A modern, AI-powered weather forecasting application built with Next.js, Genkit, and Tailwind CSS. This app provides accurate 7-day forecasts along with personalized AI insights to help you plan your week better.

## Features

- **Real-time Weather Hero**: Get an instant snapshot of current conditions, temperature, wind speed, humidity, and UV index.
- **7-Day Forecast**: A clean grid view of the upcoming week's weather, including high/low temperatures and precipitation chances.
- **AI Weather Insights**: Powered by Genkit and Gemini, providing a natural language summary of weekly trends and notable weather events.
- **City Search**: Easily look up weather for any city worldwide.
- **Detailed Day View**: Deep dive into specific atmospheric conditions for any day in the forecast.
- **Responsive Design**: Beautifully crafted with Shadcn UI and Tailwind CSS, fully optimized for both desktop and mobile.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **AI Engine**: [Genkit](https://firebase.google.com/docs/genkit) with Google Gemini
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env` file and add your `GOOGLE_GENAI_API_KEY` (or your specific provider key for Genkit).

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Explore the AI**:
   The weather insights are generated via Genkit flows located in `src/ai/flows/`.

## Project Structure

- `src/app`: Next.js pages and layouts.
- `src/components`: Reusable UI components including Shadcn primitives.
- `src/ai`: Genkit configuration and AI flows for weather summaries.
- `src/lib`: Utility functions and mock weather services.
