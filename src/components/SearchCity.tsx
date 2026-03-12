
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function SearchCity() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    // When manually searching, we default country to USA or parse if possible
    // For a real app, this would use a geocoding API to resolve full location
    const parts = query.split(',').map(p => p.trim());
    const city = parts[0];
    const country = parts[1] || 'USA';

    router.push(`/?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`);
    
    setTimeout(() => {
      setIsSearching(false);
      setQuery('');
    }, 2000);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Not Supported",
        description: "Geolocation is not supported by your browser.",
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          // Attempt reverse geocoding using a public API
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`
          );
          const data = await res.json();
          const city = data.address.city || data.address.town || data.address.village || data.address.suburb || "Current Location";
          const country = data.address.country || "USA";
          
          router.push(`/?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`);
          toast({
            title: "Location Found",
            description: `Showing weather for ${city}, ${country}`,
          });
        } catch (error) {
          router.push(`/?city=Local%20Area&country=USA`);
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        toast({
          variant: "destructive",
          title: "Location Error",
          description: "Unable to retrieve your location. Please check your permissions.",
        });
      }
    );
  };

  return (
    <div className="flex items-center w-full max-w-md gap-2">
      <form onSubmit={handleSearch} className="relative flex items-center flex-1 gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search city, country..." 
            className="pl-9 h-10 bg-white/80 border-none shadow-sm focus-visible:ring-accent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button 
          type="submit"
          size="sm" 
          className="bg-accent hover:bg-accent/90 transition-colors h-10 px-4"
          disabled={isSearching || isLocating}
        >
          {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}
        </Button>
      </form>
      <Button
        variant="outline"
        size="icon"
        className="h-10 w-10 shrink-0 border-none bg-white/80 shadow-sm hover:bg-white"
        onClick={handleLocateMe}
        disabled={isLocating}
        title="Use my current location"
      >
        {isLocating ? <Loader2 className="h-4 w-4 animate-spin text-accent" /> : <MapPin className="h-4 w-4 text-accent" />}
      </Button>
    </div>
  );
}
