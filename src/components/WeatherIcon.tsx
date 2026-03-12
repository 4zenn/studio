
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudDrizzle, 
  CloudFog, 
  Wind, 
  Moon,
  CloudSun
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

export function WeatherIcon({ condition, className }: WeatherIconProps) {
  const cond = condition.toLowerCase();
  
  if (cond.includes('sun') || cond.includes('clear')) {
    return <Sun className={className} />;
  }
  if (cond.includes('partly')) {
    return <CloudSun className={className} />;
  }
  if (cond.includes('thunder')) {
    return <CloudLightning className={className} />;
  }
  if (cond.includes('drizzle') || cond.includes('light rain')) {
    return <CloudDrizzle className={className} />;
  }
  if (cond.includes('rain')) {
    return <CloudRain className={className} />;
  }
  if (cond.includes('fog')) {
    return <CloudFog className={className} />;
  }
  if (cond.includes('wind')) {
    return <Wind className={className} />;
  }
  if (cond.includes('cloud')) {
    return <Cloud className={className} />;
  }
  
  return <Sun className={className} />;
}
