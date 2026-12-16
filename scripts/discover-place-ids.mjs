import { readFile } from 'node:fs/promises';

try {
  const localEnv = await readFile('.env', 'utf8');
  for (const line of localEnv.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
  }
} catch {}

const apiKey = process.env.GOOGLE_MAPS_API_KEY?.trim();
if (!apiKey) {
  console.error('Configure GOOGLE_MAPS_API_KEY localmente antes de consultar o Place ID Finder (Places API Text Search).');
  process.exit(1);
}

const queries = [
  ['diamante', 'Açaí Império Diamante Belo Horizonte MG'],
  ['barreiro', 'Açaí Império Barreiro Belo Horizonte MG'],
  ['jardim-industrial', 'Açaí Império Jardim Industrial Belo Horizonte MG'],
];

for (const [unit, textQuery] of queries) {
  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.googleMapsUri',
    },
    body: JSON.stringify({ textQuery, languageCode: 'pt-BR', regionCode: 'BR', maxResultCount: 5 }),
  });
  if (!response.ok) {
    console.error(`${unit}: busca Places API falhou (HTTP ${response.status}); confirme Places API (New), billing e restrições da chave.`);
    continue;
  }
  const data = await response.json();
  console.log(`\n${unit}: confirme visualmente o endereço/unidade antes de copiar o Place ID para o ambiente.`);
  for (const place of data.places || []) {
    console.log(JSON.stringify({ name: place.displayName?.text, address: place.formattedAddress, placeId: place.id, maps: place.googleMapsUri }));
  }
}
