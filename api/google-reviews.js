import { getGoogleReviews } from '../src/server/google-reviews.js';

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ code: 'method_not_allowed' });
    return;
  }

  const result = await getGoogleReviews(process.env);
  for (const [name, value] of Object.entries(result.headers)) response.setHeader(name, value);
  response.status(result.status).send(result.body);
}
