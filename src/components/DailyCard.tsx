
"use client";

import { WeatherDay } from '@/lib/weather-service';
import { WeatherIcon } from './WeatherIcon';
import { Card, CardContent } from '@/components/ui/card';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';

interface DailyCardProps {
  day: WeatherDay;
}

export function DailyCard({ day }: DailyCardProps) {
  const dateObj = parseISO(day.date);
  const isToday = format(new Date(), 'yyyy-MM-dd') === day.date;

  return (
    <Link href={`/day/${day.date}`}>
      <Card className="h-full transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer group border-none bg-white/60 backdrop-blur-sm">
        <CardContent className="p-4 flex flex-col items-center text-center">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            {isToday ? 'Today' : format(dateObj, 'EEE, MMM d')}
          </p>
          
          <div className="my-3 p-3 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors">
            <WeatherIcon condition={day.conditions} className="h-10 w-10 text-primary" />
          </div>
          
          <p className="font-medium text-sm text-foreground mb-4 h-5 line-clamp-1">
            {day.conditions}
          </p>
          
          <div className="flex items-end gap-2">
            <span className="text-xl font-headline font-bold text-foreground">
              {day.highTemp}°
            </span>
            <span className="text-sm font-medium text-muted-foreground pb-1">
              {day.lowTemp}°
            </span>
          </div>
          
          <div className="mt-4 w-full pt-4 border-t border-muted/30 flex justify-between text-[10px] text-muted-foreground font-semibold">
            <div className="flex flex-col items-center">
              <span>RAIN</span>
              <span className="text-accent">{day.precipitationChance}%</span>
            </div>
            <div className="flex flex-col items-center">
              <span>WIND</span>
              <span>{day.windSpeed} mph</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
