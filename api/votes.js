export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ ok: false, error: "Method not allowed" });

  const award = String(req.query.award || "");
  if (!["26", "27", "28"].includes(award)) {
    return res.status(400).json({ ok: false, error: "Mã hạng mục không hợp lệ." });
  }

  const upstream = `https://voting.net-solutions.vn/voting-backend/v1/vote/IjxdmHfe/final-candidates-count?awards=${award}&sortBy=3&order=3`;
  try {
    const response = await fetch(upstream, {
      method: "GET",
      headers: {
        "Accept": "application/json, text/plain, */*",
        "Referer": "https://weyoung.vn/",
        "Origin": "https://weyoung.vn",
        "User-Agent": "Mozilla/5.0"
      },
      cache: "no-store"
    });
    const body = await response.text();
    if (!response.ok) {
      return res.status(502).json({ ok: false, error: `API nguồn phản hồi HTTP ${response.status}.` });
    }
    let data;
    try { data = JSON.parse(body); }
    catch { return res.status(502).json({ ok: false, error: "API nguồn không trả JSON hợp lệ." }); }

    if (!data?.status || !Array.isArray(data?.data?.finalCandidates)) {
      return res.status(502).json({ ok: false, error: data?.message || "Không đọc được danh sách đề cử từ API nguồn." });
    }
    return res.status(200).json({
      ok: true,
      award,
      rows: data.data.finalCandidates,
      total: data.data.pagination?.totalItems ?? data.data.finalCandidates.length,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    return res.status(502).json({ ok: false, error: "Không kết nối được API bình chọn nguồn." });
  }
}
