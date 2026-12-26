// Safari/iPhone chỉ phát video khi máy chủ trả lời được yêu cầu từng đoạn (Range).
// File này bổ sung phần đó cho các file .mp4; mọi file khác giữ nguyên.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const range = request.headers.get('Range');
    if (!url.pathname.endsWith('.mp4')) return env.ASSETS.fetch(request);

    const h = new Headers(request.headers);
    h.delete('Range');
    h.delete('If-Range');
    if (range) { h.delete('If-None-Match'); h.delete('If-Modified-Since'); }
    const res = await env.ASSETS.fetch(new Request(url, { method: request.method, headers: h }));
    if (res.status !== 200) return res;

    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    const m = /^bytes=(\d*)-(\d*)$/.exec((range || '').trim());
    if (request.method !== 'GET' || !m || (!m[1] && !m[2])) {
      return new Response(res.body, { status: 200, headers });
    }

    let body = res.body;
    let total = Number(res.headers.get('Content-Length'));
    if (!total || res.headers.get('Content-Encoding')) {
      const buf = await res.arrayBuffer();
      total = buf.byteLength;
      body = new Response(buf).body;
    }
    let start, end;
    if (m[1]) {
      start = Number(m[1]);
      end = m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
    } else {
      start = Math.max(total - Number(m[2]), 0);
      end = total - 1;
    }
    if (start >= total || start > end) {
      await body.cancel();
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    }
    headers.delete('Content-Encoding');
    headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
    headers.set('Content-Length', String(end - start + 1));
    if (start === 0 && end === total - 1) return new Response(body, { status: 206, headers });
    return new Response(cut(body, start, end), { status: 206, headers });
  },
};

function cut(body, start, end) {
  const reader = body.getReader();
  let pos = 0;
  return new ReadableStream({
    async pull(c) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return c.close();
        const from = Math.max(start - pos, 0);
        const to = Math.min(end + 1 - pos, value.byteLength);
        pos += value.byteLength;
        if (to > from) c.enqueue(value.subarray(from, to));
        if (pos > end) { c.close(); await reader.cancel(); return; }
        if (to > from) return;
      }
    },
    cancel(r) { return reader.cancel(r); },
  });
}
