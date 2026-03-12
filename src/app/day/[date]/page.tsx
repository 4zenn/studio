
import { getWeatherData } from '@/lib/weather-service';
import { WeatherIcon } from '@/components/WeatherIcon';
import { ChevronLeft, MapPin, Wind, Droplets, Sun, CloudRain, ShieldCheck, Thermometer, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HourlyTempChart } from '@/components/HourlyTempChart';

export default async function DayDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ date: string }>;
  searchParams: Promise<{ city?: string; country?: string }>;
}) {
  const { date } = await params;
  const sParams = await searchParams;
  const city = sParams.city || 'San Francisco';
  const country = sParams.country || 'USA';
  const weather = await getWeatherData(city, country);
  const day = weather.forecast.find(f => f.date === date) || weather.forecast[0];
  
  const dateObj = parseISO(day.date);

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="bg-white/50 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href={`/?city=${city}&country=${country}`} className="p-2 hover:bg-muted rounded-full transition-colors">
            <ChevronLeft className="h-5 w-5 text-primary" />
          </Link>
          <span className="text-lg font-headline font-bold text-primary">Forecast Detail</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Main Info Card */}
          <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl shadow-primary/5 p-8 lg:p-12 border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground font-medium">
                  <MapPin className="h-4 w-4" />
                  <span>{weather.city}, {weather.country}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-headline font-bold">
                  {format(dateObj, 'EEEE, MMMM do')}
                </h1>
                <p className="text-xl font-medium text-accent">
                  {day.conditions}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4">
                   <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold">
                    <Thermometer className="h-4 w-4" />
                    High: {day.highTemp}°
                   </div>
                   <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full text-muted-foreground font-bold">
                    <Thermometer className="h-4 w-4" />
                    Low: {day.lowTemp}°
                   </div>
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-150" />
                <WeatherIcon condition={day.conditions} className="h-48 w-48 text-primary relative z-10 drop-shadow-xl" />
              </div>
            </div>
          </div>

          {/* Hourly Trend Chart */}
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Temperature Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <HourlyTempChart data={day.hourlyForecast} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <CloudRain className="h-5 w-5 text-accent" />
                  Atmospheric Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-center p-4 rounded-2xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Humidity</span>
                  </div>
                  <span className="text-xl font-bold">{day.humidity}%</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-2xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <Wind className="h-5 w-5 text-teal-500" />
                    <span className="font-medium">Wind Speed</span>
                  </div>
                  <span className="text-xl font-bold">{day.windSpeed} mph</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  Environmental Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-center p-4 rounded-2xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <Sun className="h-5 w-5 text-orange-400" />
                    <span className="font-medium">UV Index</span>
                  </div>
                  <span className="text-xl font-bold">{day.uvIndex} (Moderate)</span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-2xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <CloudRain className="h-5 w-5 text-blue-400" />
                    <span className="font-medium">Precipitation</span>
                  </div>
                  <span className="text-xl font-bold">{day.precipitationChance}%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-sm bg-primary/5 border-primary/10 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-headline font-bold text-primary">Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed text-foreground/80">
                {day.description} On this {format(dateObj, 'EEEE')}, residents of {weather.city} can expect temperatures ranging between {day.lowTemp}°F and {day.highTemp}°F. With a precipitation chance of {day.precipitationChance}%, it's recommended to {day.precipitationChance > 30 ? 'carry an umbrella just in case' : 'enjoy the mostly dry weather'}.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
