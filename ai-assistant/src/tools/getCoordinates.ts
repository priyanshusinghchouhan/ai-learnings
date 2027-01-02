import z from "zod";

const coordinatesResponseSchema = z.object ({
    id: z.number(),
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    country: z.string()
})

const GeocodingResponse = z.object ({
    results: z.array(coordinatesResponseSchema).optional()
})

export async function getCoordinates(city: string) {
  try {
    
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&countryCode=IN`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    const validatedData = GeocodingResponse.parse(data);

    const location = validatedData.results?.[0];
    
    if (!location) {
        throw new Error("City not found");
    }

    const {latitude, longitude} = location;

    return { latitude, longitude };

  } catch (error) {
    console.error("Failed to fetch:", error);
    throw error;
  }
}