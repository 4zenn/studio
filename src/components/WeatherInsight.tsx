
"use client";

import { useEffect, useState } from 'react';
import { getWeatherInsightSummary, WeatherInsightSummaryOutput } from '@/ai/flows/weather-insight-summary';
import { WeatherData } from '@/lib/weather-service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

interface WeatherInsightProps {
  weather: WeatherData;
}

export function WeatherInsight({ weather }: WeatherInsightProps) {
  const [insight, setInsight] = useState<WeatherInsightSummaryOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsight() {
      setLoading(true);
      try {
        const result = await getWeatherInsightSummary({
          city: weather.city,
          country: weather.country,
          forecast: weather.forecast.map(f => ({
            date: f.date,
            highTemp: f.highTemp,
            lowTemp: f.lowTemp,
            conditions: f.conditions,
            precipitationChance: f.precipitationChance
          }))
        });
        setInsight(result);
      } catch (error) {
        console.error("Failed to fetch GenAI insight:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchInsight();
  }, [weather]);

  return (
    <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-16 w-16 text-primary" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-headline flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" />
          Weekly AI Insight
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center gap-3 py-4 text-muted-foreground animate-pulse">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating your personalized weather summary...</span>
          </div>
        ) : insight ? (
          <p className="text-sm leading-relaxed text-foreground/80 font-body">
            {insight.summary}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Insight currently unavailable.</p>
        )}
      </CardContent>
    </Card>
  );
}
