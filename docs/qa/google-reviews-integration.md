# Google Places reviews: configuração pendente

A interface já consulta o endpoint same-origin `/api/google-reviews`. Em implantação Vercel, `api/google-reviews.js` usa Places API (New) Place Details; no Vite, o mesmo handler funciona no servidor de desenvolvimento. A chave fica somente no servidor e a API não guarda os textos em cache. Cada ficha pode retornar até cinco reviews; a página exibe no máximo três por ficha, com nota, data, autor/atribuição, foto/perfil quando fornecidos e link `googleMapsUri` da avaliação original. Reviews sem atribuição do autor ou link direto não são exibidas.

## Dados que o responsável pela conta precisa configurar

1. Criar ou selecionar o projeto Google Cloud que será dono da integração, ativar **Places API (New)** e o faturamento.
2. Criar uma chave de API de servidor restrita ao serviço Places API (New). Não usar prefixo `VITE_`, não colocar a chave no navegador e não enviá-la em chat/commit. Local: copiar `.env.example` para `.env` e preencher `GOOGLE_MAPS_API_KEY`; produção: cadastrar a mesma variável como secret/environment variable da função serverless.
3. Com essa chave, executar `npm run places:discover`. O script usa Text Search (New) para listar candidatos das consultas `Açaí Império Diamante Belo Horizonte MG`, `Açaí Império Barreiro Belo Horizonte MG` e `Açaí Império Jardim Industrial Belo Horizonte MG`, com ID, endereço e link Maps. Confirmar o endereço de cada resultado contra a ficha real da unidade antes de copiar os três IDs para `GOOGLE_PLACE_ID_DIAMANTE`, `GOOGLE_PLACE_ID_BARREIRO` e `GOOGLE_PLACE_ID_JARDIM_INDUSTRIAL` no `.env` local e nas variáveis do servidor.
4. Publicar em hospedagem com suporte a `/api/google-reviews` como função de servidor; o build estático sozinho não executa a consulta ao Google.

O endpoint solicita `reviews`, uma categoria de cobrança Place Details Enterprise + Atmosphere. O responsável deve habilitar billing e conferir os preços/limites do projeto Google antes da publicação. Enquanto chave ou IDs faltarem, o endpoint retorna `reviews_not_configured` sem revelar valores; a interface mantém links Google Maps de cada unidade e não inventa avaliações.

## Documentação oficial consultada

- [Place Details (New)](https://developers.google.com/maps/documentation/places/web-service/place-details): consulta de avaliações por Place ID; o Google retorna até cinco reviews por lugar.
- [Text Search (New)](https://developers.google.com/maps/documentation/places/web-service/text-search): descoberta oficial de candidatos e IDs.
- [Políticas de atribuição para fotos e reviews](https://developers.google.com/maps/documentation/places/web-service/policies#photos-and-reviews): atribuir o autor e dar acesso direto à fonte de cada avaliação por `googleMapsUri`.
