
import { addDays, format, setHours } from 'date-fns';

export interface HourlyForecast {
  time: string;
  temp: number;
}

export interface WeatherDay {
  date: string;
  highTemp: number;
  lowTemp: number;
  conditions: string;
  precipitationChance: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  description: string;
  hourlyForecast: HourlyForecast[];
}

export interface WeatherData {
  city: string;
  country: string;
  currentTemp: number;
  currentConditions: string;
  forecast: WeatherDay[];
}

const CONDITION_POOL = [
  'Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Rainy', 
  'Thunderstorms', 'Clear Skies', 'Foggy', 'Windy'
];

const DESCRIPTIONS: Record<string, string> = {
  'Sunny': 'A bright and beautiful day with plenty of sunshine.',
  'Partly Cloudy': 'A mix of sun and clouds, perfect for outdoor activities.',
  'Cloudy': 'Overcast skies today, keep an eye out for potential drizzle.',
  'Light Rain': 'Mild showers throughout the day. Don\'t forget your umbrella.',
  'Rainy': 'Expect steady rainfall. A good day to stay indoors.',
  'Thunderstorms': 'Potentially severe weather with lightning and heavy rain.',
  'Clear Skies': 'Crystal clear skies tonight, perfect for stargazing.',
  'Foggy': 'Low visibility expected in the morning hours.',
  'Windy': 'Strong gusts of wind likely throughout the afternoon.'
};

export async function getWeatherData(city: string = 'San Francisco', country: string = 'USA'): Promise<WeatherData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const forecast: WeatherDay[] = Array.from({ length: 7 }).map((_, i) => {
    const condition = CONDITION_POOL[Math.floor(Math.random() * CONDITION_POOL.length)];
    const baseTemp = 60 + Math.random() * 20;
    
    // Generate 24 hours of data starting from 6am
    const hourlyForecast: HourlyForecast[] = Array.from({ length: 12 }).map((_, h) => {
      const hour = 6 + h;
      // Simple bell curve for temp: peak at 2pm (14:00)
      const offset = -Math.pow(hour - 14, 2) / 8;
      return {
        time: format(setHours(new Date(), hour), 'h a'),
        temp: Math.round(baseTemp + offset)
      };
    });

    return {
      date: format(addDays(new Date(), i), 'yyyy-MM-dd'),
      highTemp: Math.round(baseTemp + 5),
      lowTemp: Math.round(baseTemp - 10),
      conditions: condition,
      precipitationChance: Math.floor(Math.random() * 100),
      humidity: 40 + Math.floor(Math.random() * 40),
      windSpeed: 5 + Math.floor(Math.random() * 15),
      uvIndex: Math.floor(Math.random() * 11),
      description: DESCRIPTIONS[condition] || 'Variable conditions expected.',
      hourlyForecast
    };
  });

  return {
    city,
    country,
    currentTemp: forecast[0].highTemp - 2,
    currentConditions: forecast[0].conditions,
    forecast
  };
}
