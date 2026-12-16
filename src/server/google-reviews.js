const GOOGLE_PLACES_URL = 'https://places.googleapis.com/v1/places/';

export const REVIEW_UNITS = [
  { key: 'diamante', name: 'Açaí Império Diamante', placeIdEnv: 'GOOGLE_PLACE_ID_DIAMANTE' },
  { key: 'barreiro', name: 'Açaí Império Barreiro', placeIdEnv: 'GOOGLE_PLACE_ID_BARREIRO' },
  { key: 'jardim-industrial', name: 'Açaí Império Jardim Industrial', placeIdEnv: 'GOOGLE_PLACE_ID_JARDIM_INDUSTRIAL' },
];

const json = (status, data) => ({
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  body: JSON.stringify(data),
});

export async function getGoogleReviews(env = process.env, requestFetch = fetch) {
  const apiKey = env.GOOGLE_MAPS_API_KEY?.trim();
  const missing = REVIEW_UNITS.filter((unit) => !env[unit.placeIdEnv]?.trim()).map((unit) => unit.placeIdEnv);
  if (!apiKey || missing.length) {
    return json(503, { code: 'reviews_not_configured', missing: [...(!apiKey ? ['GOOGLE_MAPS_API_KEY'] : []), ...missing] });
  }

  const fieldMask = [
    'id', 'displayName', 'googleMapsUri', 'reviews.name', 'reviews.rating', 'reviews.text',
    'reviews.originalText', 'reviews.publishTime', 'reviews.relativePublishTimeDescription',
    'reviews.authorAttribution', 'reviews.googleMapsUri',
  ].join(',');

  const units = await Promise.all(REVIEW_UNITS.map(async (unit) => {
    const placeId = env[unit.placeIdEnv].trim();
    try {
      const response = await requestFetch(`${GOOGLE_PLACES_URL}${encodeURIComponent(placeId)}?languageCode=pt-BR&regionCode=BR`, {
        headers: { 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': fieldMask },
      });
      if (!response.ok) return { key: unit.key, name: unit.name, reviews: [], error: 'place_unavailable' };
      const place = await response.json();
      const reviews = (place.reviews || []).slice(0, 5).map((review) => ({
        name: review.name || '',
        rating: review.rating || null,
        text: review.text?.text || review.originalText?.text || '',
        publishTime: review.publishTime || '',
        relativePublishTimeDescription: review.relativePublishTimeDescription || '',
        author: {
          displayName: review.authorAttribution?.displayName || '',
          uri: review.authorAttribution?.uri || '',
          photoUri: review.authorAttribution?.photoUri || '',
        },
        googleMapsUri: review.googleMapsUri || '',
      })).filter((review) => review.googleMapsUri && review.author.displayName).slice(0, 3);
      return { key: unit.key, name: place.displayName?.text || unit.name, reviews };
    } catch {
      return { key: unit.key, name: unit.name, reviews: [], error: 'place_unavailable' };
    }
  }));

  return json(200, { units });
}
