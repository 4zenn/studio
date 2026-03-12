# zol-weatherize ☀️🌧️

A modern, AI-powered weather forecasting application built with Next.js, Genkit, and Tailwind CSS. This app provides accurate 7-day forecasts along with personalized AI insights to help you plan your week better.

## Features

- **Real-time Weather Hero**: Get an instant snapshot of current conditions, temperature, wind speed, humidity, and UV index.
- **7-Day Forecast**: A clean grid view of the upcoming week's weather, including high/low temperatures and precipitation chances.
- **AI Weather Insights**: Powered by Genkit and Gemini, providing a natural language summary of weekly trends and notable weather events.
- **City Search & Auto-Location**: Detects your location automatically or lets you search for any city worldwide.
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
   Create a `.env` file and add your `GOOGLE_GENAI_API_KEY`.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

## Production Deployment

This app is optimized for web production. For the best experience, we recommend deploying to **Firebase App Hosting**.

### Deploying to Firebase App Hosting

1. **Initialize Firebase**:
   ```bash
   firebase init apphosting
   ```
2. **Configure Environment Secrets**:
   Ensure your `GOOGLE_GENAI_API_KEY` is added to the Secret Manager in the Google Cloud Console and referenced in your Firebase App Hosting configuration.
3. **Deploy**:
   Push your code to your connected GitHub repository, and Firebase will automatically build and deploy your app.

---
*Note: This is a Next.js web application and is not intended for deployment on Expo.dev (React Native).*
