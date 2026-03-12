
"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

/**
 * @fileOverview Automatically detects the user's location on initial load 
 * if no city is specified in the search parameters.
 */
export function AutoLocation() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hasAttempted, setHasAttempted] = useState(false);

  useEffect(() => {
    const city = searchParams.get('city');
    
    // Only attempt auto-location if no city is present and we haven't tried this session
    if (!city && !hasAttempted) {
      setHasAttempted(true);
      
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`
              );
              const data = await res.json();
              const detectedCity = data.address.city || data.address.town || data.address.village || "Local Area";
              const detectedCountry = data.address.country || "USA";
              router.push(`/?city=${encodeURIComponent(detectedCity)}&country=${encodeURIComponent(detectedCountry)}`);
            } catch (e) {
              console.error("Auto-location geocoding failed", e);
            }
          },
          (error) => {
            console.warn("User denied location access or error occurred", error);
          }
        );
      }
    }
  }, [router, searchParams, hasAttempted]);

  return null;
}
