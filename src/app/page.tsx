
import { getWeatherData } from '@/lib/weather-service';
import { DailyCard } from '@/components/DailyCard';
import { WeatherIcon } from '@/components/WeatherIcon';
import { WeatherInsight } from '@/components/WeatherInsight';
import { SearchCity } from '@/components/SearchCity';
import { AutoLocation } from '@/components/AutoLocation';
import { MapPin, Wind, Droplets, Sun, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { Suspense } from 'react';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; country?: string }>;
}) {
  const params = await searchParams;
  const city = params.city || 'San Francisco';
  const country = params.country || 'USA';
  const weather = await getWeatherData(city, country);
  const today = weather.forecast[0];

  return (
    <div className="min-h-screen bg-background pb-12">
      <Suspense fallback={null}>
        <AutoLocation />
      </Suspense>
      
      {/* Header / Search */}
      <header className="bg-white/50 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-primary p-2 rounded-lg">
              <Sun className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl hidden md:block font-headline font-bold tracking-tight text-primary">zol-weatherize</span>
          </div>
          <SearchCity />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8 space-y-8">
        {/* Current Weather Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden bg-primary text-white p-8 lg:p-12 shadow-xl shadow-primary/20">
            <div className="relative z-10 flex flex-col md:flex-row justify-between h-full">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white/80 font-medium">
                  <MapPin className="h-4 w-4" />
                  <span>{weather.city}, {weather.country}</span>
                </div>
                <div>
                  <h1 className="text-7xl md:text-8xl font-headline font-bold mb-2">
                    {weather.currentTemp}°
                  </h1>
                  <p className="text-xl md:text-2xl font-medium text-white/90">
                    {weather.currentConditions}
                  </p>
                </div>
                <div className="flex items-center gap-6 pt-6">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-white/70">
                      <Wind className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase">Wind</span>
                    </div>
                    <span className="font-bold">{today.windSpeed} mph</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-white/70">
                      <Droplets className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase">Humidity</span>
                    </div>
                    <span className="font-bold">{today.humidity}%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-white/70">
                      <Sun className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase">UV Index</span>
                    </div>
                    <span className="font-bold">{today.uvIndex}</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 md:mt-0 flex items-center justify-center">
                <WeatherIcon 
                  condition={weather.currentConditions} 
                  className="h-32 w-32 md:h-48 md:w-48 drop-shadow-2xl" 
                />
              </div>
            </div>
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <WeatherInsight weather={weather} />
            
            <div className="p-6 rounded-3xl bg-white border shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-primary font-bold">
                <Calendar className="h-5 w-5" />
                <h3 className="font-headline">Day Details</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {today.description}
              </p>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between text-sm py-2 border-b border-muted/30">
                  <span className="text-muted-foreground">High / Low</span>
                  <span className="font-bold">{today.highTemp}° / {today.lowTemp}°</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-muted/30">
                  <span className="text-muted-foreground">Precipitation</span>
                  <span className="font-bold">{today.precipitationChance}%</span>
                </div>
                <div className="flex justify-between text-sm py-2">
                  <span className="text-muted-foreground">Local Date</span>
                  <span className="font-bold">{format(parseISO(today.date), 'MMMM d, yyyy')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7-Day Forecast Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-headline font-bold text-foreground">7-Day Forecast</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {weather.forecast.map((day) => (
              <DailyCard key={day.date} day={day} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
