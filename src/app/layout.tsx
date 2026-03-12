import type {Metadata, Viewport} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'zol-weatherize | AI-Powered Weather Forecasting',
  description: 'Get accurate 7-day weather forecasts with personalized AI insights powered by Genkit and Gemini.',
  keywords: ['weather', 'forecast', 'AI', 'Genkit', 'Gemini', 'Next.js'],
  authors: [{ name: 'zol-weatherize Team' }],
  openGraph: {
    title: 'zol-weatherize | AI-Powered Weather Forecasting',
    description: 'Personalized AI weather insights for your city.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#3b82f6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
