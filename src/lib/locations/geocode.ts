type GeocodeCoordinates = {
  latitude: number;
  longitude: number;
};

export async function geocodeAddress(
  address?: string,
  city?: string,
  state?: string,
  zipCode?: string,
): Promise<GeocodeCoordinates | null> {
  const queryParts = [address, city, state, zipCode].filter(Boolean) as string[];
  const query = queryParts.join(", ").trim();

  if (!query) {
    return null;
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`,
      {
        headers: {
          "Accept-Language": "en",
          "User-Agent": "PandaExpressNutritionCalculator/1.0",
        },
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as Array<{ lat?: string; lon?: string }>;
    const firstMatch = data?.[0];

    if (!firstMatch?.lat || !firstMatch?.lon) {
      return null;
    }

    return {
      latitude: Number(firstMatch.lat),
      longitude: Number(firstMatch.lon),
    };
  } catch {
    return null;
  }
}
