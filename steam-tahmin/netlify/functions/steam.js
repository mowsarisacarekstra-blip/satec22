// Steam yorumlarını sunucu tarafında çeker (CORS sorunu olmaz).
// Valve eski /appreviews uç noktasını 22 Ekim 2026'da kapattı; yeni API: IUserReviewsService/GetAppReviews
// Kullanım: /.netlify/functions/steam?id=730&language=turkish
exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const id = String(q.id || '').replace(/\D/g, '');
  const lang = q.language === 'turkish' ? 'turkish' : 'english';
  if (!id) return { statusCode: 400, body: '{}' };
  const input = encodeURIComponent(JSON.stringify({ appid: +id, filter: 1, languages: [lang], num_per_page: 100, purchase_type: 1 }));
  const url = `https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/?input_json=${input}`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' } });
    return { statusCode: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' }, body: await r.text() };
  } catch (e) {
    return { statusCode: 502, body: '{}' };
  }
};
