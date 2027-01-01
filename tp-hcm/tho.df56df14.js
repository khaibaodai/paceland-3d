/* THỢ NỀN (Web Worker): tải tệp ô, giải nén, dựng hình cho card đồ họa.
   Định dạng tệp: xem du-lieu/cong-cu/chung.py (ghi) và dong-goi.py. Tọa độ trong ô: x = đông, y = bắc (mét). */
'use strict';
const PI = Math.PI;
/* ---------- giải nén gzip khi trình duyệt chưa có DecompressionStream ---------- */
function giaiNen(s) {
  let p = 10; const f = s[3]; if (f & 4) p += 2 + s[p] + (s[p + 1] << 8); if (f & 8) while (s[p++]); if (f & 16) while (s[p++]); if (f & 2) p += 2;
  let ra = new Uint8Array(s.length * 4), o = 0, bb = 0, bn = 0;
  const bit = n => { while (bn < n) { bb |= s[p++] << bn; bn += 8; } const v = bb & (1 << n) - 1; bb >>>= n; bn -= n; return v; };
  const cay = L => { const c = new Uint16Array(16), h = new Uint16Array(L.length), t = new Uint16Array(16); for (const l of L) c[l]++; c[0] = 0; for (let i = 1; i < 16; i++) t[i] = t[i - 1] + c[i - 1]; for (let i = 0; i < L.length; i++) if (L[i]) h[t[L[i]]++] = i; return { c, h }; };
  const ma = t => { let k = 0, d = 0, i = 0; for (let l = 1; l < 16; l++) { k |= bit(1); const c = t.c[l]; if (k - c < d) return t.h[i + k - d]; i += c; d = d + c << 1; k <<= 1; } throw new Error('gzip'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], TT = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  const cho = n => { if (o + n > ra.length) { const b = new Uint8Array(Math.max(ra.length * 2, o + n)); b.set(ra); ra = b; } };
  let cuoi = 0, cl, cd;
  while (!cuoi) {
    cuoi = bit(1); const k = bit(2);
    if (!k) { bb = bn = 0; const n = s[p] | s[p + 1] << 8; p += 4; cho(n); ra.set(s.subarray(p, p + n), o); o += n; p += n; continue; }
    if (k === 1) { const L = new Uint8Array(288).fill(8); L.fill(9, 144, 256); L.fill(7, 256, 280); cl = cay(L); cd = cay(new Uint8Array(30).fill(5)); }
    else { const hl = bit(5) + 257, hd = bit(5) + 1, hc = bit(4) + 4, L = new Uint8Array(19); for (let i = 0; i < hc; i++) L[TT[i]] = bit(3); const c = cay(L), D = new Uint8Array(hl + hd); for (let i = 0; i < hl + hd;) { const v = ma(c); if (v < 16) D[i++] = v; else { const x = v === 16 ? D[i - 1] : 0; let n = v === 16 ? 3 + bit(2) : v === 17 ? 3 + bit(3) : 11 + bit(7); while (n--) D[i++] = x; } } cl = cay(D.subarray(0, hl)); cd = cay(D.subarray(hl)); }
    for (;;) { let v = ma(cl); if (v < 256) { cho(1); ra[o++] = v; } else if (v === 256) break; else { v -= 257; const n = LB[v] + bit(LE[v]), d = ma(cd), x = DB[d] + (DE[d] ? bit(DE[d]) : 0); cho(n); for (let i = 0; i < n; i++, o++) ra[o] = ra[o - x]; } }
  }
  return ra.subarray(0, o);
}
async function tai(u, co) {   // co: trang đã tải sẵn thì đưa thẳng nội dung
  let b = co && new Uint8Array(co); for (let lan = 0; !b; lan++) try { const r = await fetch(u); if (!r.ok) throw new Error(r.status + ' ' + u); b = new Uint8Array(await r.arrayBuffer()); } catch (e) { if (lan > 1) throw e; await new Promise(r => setTimeout(r, 500 + lan * 1500)); }
  if (b[0] === 31 && b[1] === 139) b = self.DecompressionStream ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : giaiNen(b).slice();
  if (b[0] !== 80 || b[1] !== 76 || b[2] !== 67) throw new Error('tệp lạ ' + u);
  const n = new DataView(b.buffer, b.byteOffset).getUint32(4, true), h = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), M = {}, K = { u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, i2: Int16Array, f4: Float32Array };
  for (const k in h.m) { const [t, o, c] = h.m[k], T = K[t]; M[k] = new T(b.buffer.slice(b.byteOffset + 8 + n + o, b.byteOffset + 8 + n + o + c * T.BYTES_PER_ELEMENT)); }
  delete h.m; return { h, M };
}
/* varint zigzag sai phân -> Int32Array */
function gv(a, n) { const r = new Int32Array(n); let p = 0, v = 0; for (let i = 0; i < n; i++) { let z = 0, s = 0, b; do { b = a[p++]; z += (b & 127) * 2 ** s; s += 7; } while (b & 128); v += z % 2 ? -(z + 1) / 2 : z / 2; r[i] = v; } return r; }
/* số giả ngẫu nhiên lặp lại được theo hạt */
function rng(s) { s = s | 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; }

/* ---------- tam giác hóa đa giác đơn (mái nhà) ---------- */
function catTai(P) {
  const n = P.length >> 1, V = [], T = []; if (n === 4) { const c = (a, b, d) => (P[b * 2] - P[a * 2]) * (P[d * 2 + 1] - P[a * 2 + 1]) - (P[b * 2 + 1] - P[a * 2 + 1]) * (P[d * 2] - P[a * 2]); if (c(0, 1, 2) > 0 && c(0, 2, 3) > 0) return [0, 1, 2, 0, 2, 3]; if (c(1, 2, 3) > 0 && c(1, 3, 0) > 0) return [1, 2, 3, 1, 3, 0]; }
  for (let i = 0; i < n; i++) V.push(i); let dem = 0, i = 0;
  while (V.length > 3 && dem < V.length * 2) {
    const m = V.length, a = V[(i + m - 1) % m], b = V[i % m], c = V[(i + 1) % m], ax = P[a * 2], ay = P[a * 2 + 1], bx = P[b * 2], by = P[b * 2 + 1], cx = P[c * 2], cy = P[c * 2 + 1], s = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); let ok = s > 1e-9;
    if (ok) for (const k of V) { if (k === a || k === b || k === c) continue; const x = P[k * 2], y = P[k * 2 + 1]; if ((bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0 && (cx - bx) * (y - by) - (cy - by) * (x - bx) >= 0 && (ax - cx) * (y - cy) - (ay - cy) * (x - cx) >= 0) { ok = false; break; } }
    if (ok || Math.abs(s) <= 1e-9) { if (ok) T.push(a, b, c); V.splice(i % m, 1); dem = 0; if (i >= V.length) i = 0; } else { i = (i + 1) % m; dem++; }
  }
  if (V.length === 3) T.push(V[0], V[1], V[2]); return T;
}

/* ---------- bộ gom khối đa giác: mỗi đỉnh 5 số thực (x, cao, z, u dọc tường, đỉnh khối) + 8 byte (pháp tuyến x, z lệch 128 | mái 0/1 | - | màu | loại | hạt | -) ---------- */
class Khoi {
  constructor(n) { this.c = n || 4096; this.f = new Float32Array(this.c * 5); this.u8 = new Uint8Array(this.c * 8); this.n = 0; this.t = []; }
  no(k) { if (this.n + k <= this.c) return; while (this.n + k > this.c) this.c *= 2; const f = new Float32Array(this.c * 5), u = new Uint8Array(this.c * 8); f.set(this.f); u.set(this.u8); this.f = f; this.u8 = u; }
  v(x, h, y, u, top, nx, ny, r, m, k, s) { const i = this.n * 5, j = this.n * 8, f = this.f, b = this.u8; f[i] = x; f[i + 1] = h; f[i + 2] = -y; f[i + 3] = u; f[i + 4] = top; b[j] = 128 + nx * 127; b[j + 1] = 128 - ny * 127; b[j + 2] = r; b[j + 4] = m; b[j + 5] = k; b[j + 6] = s; return this.n++; }
  them(P, y0, y1, m, k, s) {                                   // P: [x,y,...] ngược chiều kim đồng hồ
    const n = P.length >> 1; this.no(n * 5); let u = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, ax = P[i * 2], ay = P[i * 2 + 1], bx = P[j * 2], by = P[j * 2 + 1], L = Math.hypot(bx - ax, by - ay); if (L < .05) continue;
      const nx = (by - ay) / L, ny = -(bx - ax) / L, a = this.v(ax, y0, ay, u, y1, nx, ny, 0, m, k, s), b = this.v(bx, y0, by, u + L, y1, nx, ny, 0, m, k, s), c = this.v(bx, y1, by, u + L, y1, nx, ny, 0, m, k, s), d = this.v(ax, y1, ay, u, y1, nx, ny, 0, m, k, s); this.t.push(a, b, c, a, c, d); u += L;
    }
    const o = this.n; for (let i = 0; i < n; i++) this.v(P[i * 2], y1, P[i * 2 + 1], 0, y1, 0, 0, 1, m, k, s); for (const t of catTai(P)) this.t.push(o + t);
  }
  xong() { return { f: this.f.slice(0, this.n * 5), b: this.u8.slice(0, this.n * 8), t: this.n < 65536 ? new Uint16Array(this.t) : new Uint32Array(this.t), n: this.n }; }
}
/* ---------- bộ gom hộp nhà: 12 byte/nhà: x,y,cao (u16) | dài, rộng, góc, màu|mái, loại, hạt (u8) ---------- */
class Hop {
  constructor(n) { this.c = n || 1024; this.b = new ArrayBuffer(this.c * 12); this.w = new Uint16Array(this.b); this.u = new Uint8Array(this.b); this.n = 0; }
  them(x, y, h, a, b, g, m, k, s) {
    if (this.n === this.c) { this.c *= 2; const q = new ArrayBuffer(this.c * 12), u = new Uint8Array(q); u.set(this.u); this.b = q; this.w = new Uint16Array(q); this.u = u; }
    const i = this.n * 6, j = this.n * 12; this.w[i] = x; this.w[i + 1] = y; this.w[i + 2] = h; this.u[j + 6] = a; this.u[j + 7] = b; this.u[j + 8] = g; this.u[j + 9] = m; this.u[j + 10] = k; this.u[j + 11] = s; this.n++;
  }
  xong() { return { b: new Uint16Array(this.b.slice(0, this.n * 12)), n: this.n }; }
}
const NANG = [9, 8, 6, 9, 9, 5, 4, 3, 5.5, 4.5, 4, 2, 2, 1.5, 2.5, 1.6, .5, 2.2, 1.4, 1.2, .9, .8, 3, 1.6, 5, 6, 2.5, 2, 3, 2.5, 2, 3], TNG = NANG.reduce((a, b) => a + b, 0);
function boc(r) { let v = r * TNG; for (let i = 0; i < 32; i++) if ((v -= NANG[i]) < 0) return i; return 0; }
/* cắt một dãy nhà dính nhau thành từng căn ~4,7 m; hx,hy tâm (m), a dài theo góc g (rad), b sâu */
function catDay(H, tl, le, hx, hy, a, b, g, h, m, R) {
  const k = Math.max(1, Math.round(a / (4.1 + R() * 1.3))), w = a / k, c = Math.cos(g), s = Math.sin(g), hai = b > 21, hg = Math.round((g / PI + .5) * 256) & 255;
  for (let r = 0; r < (hai ? 2 : 1); r++) for (let i = 0; i < k; i++) {
    const d0 = hai ? b / 2 : b, lui = R() * R() * 1.6, d = d0 - lui, vb = (hai ? (r ? .25 : -.25) * b : 0) + (R() < .5 ? -.5 : .5) * lui, ua = (i + .5) * w - a / 2, x = hx + c * ua - s * vb, y = hy + s * ua + c * vb; let q = R(), hh = h + (R() - .5) * 1.8 + (q < .13 ? -3.3 : q > .84 ? 3.3 : 0); hh = Math.max(3.6, hh);
    const ma = R() < .4 ? m & 31 : boc(R()), do_ = ma >= 8 && ma <= 13 || ma === 28 || ma === 29, t = R(), mai = do_ ? (t < .5 ? 3 : t < .75 ? 2 : 1) : t < .5 ? 1 : t < .72 ? 0 : 2, hat = R() * 255 | 0;
    H.them((x + le) / tl, (y + le) / tl, hh * 10, Math.min(255, d * 4), Math.max(5, w * 4), hg, ma | mai << 5, 0, hat);
    if (mai === 1 && w > 3) { const e = (.12 + R() * .22) * d * (R() < .5 ? -1 : 1); H.them((x - s * e + le) / tl, (y + c * e + le) / tl, (hh + 2.5) * 10, 3.4 * 4, Math.min(w - .5, 2.7) * 4, hg, ma < 8 ? ma : 2, 7, hat); }
  }
}
/* đa giác nhiều nhà dính nhau -> các căn theo lát dọc trục dài */
function catManh(H, tl, le, P, h, m, R) {
  const n = P.length >> 1; let g = 0, mx = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = P[j * 2] - P[i * 2], dy = P[j * 2 + 1] - P[i * 2 + 1], L = Math.hypot(dx, dy); if (L > mx) { mx = L; g = Math.atan2(dy, dx); } }
  const c = Math.cos(g), s = Math.sin(g), U = [], V = []; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (let i = 0; i < n; i++) { const u = P[i * 2] * c + P[i * 2 + 1] * s, v = -P[i * 2] * s + P[i * 2 + 1] * c; U.push(u); V.push(v); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const k = Math.max(1, Math.round((u1 - u0) / (4.2 + R() * 1.1))), w = (u1 - u0) / k;
  for (let i = 0; i < k; i++) {
    const u = u0 + (i + .5) * w, X = []; for (let a = 0; a < n; a++) { const b = (a + 1) % n; if ((U[a] > u) !== (U[b] > u)) X.push(V[a] + (V[b] - V[a]) * (u - U[a]) / (U[b] - U[a])); } X.sort((a, b) => a - b);
    for (let e = 0; e + 1 < X.length; e += 2) { const d = X[e + 1] - X[e]; if (d < 3.4) continue; const v = (X[e] + X[e + 1]) / 2; catDay(H, tl, le, u * c - v * s, u * s + v * c, w, d, g, h, m, R); }
  }
}

function dungO(h, M, gon) {
  const nh = h.nh.reduce((a, b) => a + b, 0), X = gv(M.hx, nh), Y = gv(M.hy, nh), tl = h.tl, le = h.le, seed = h.o[0] / 1000 * 7919 + h.o[1] / 1000 * 104729, R = rng(seed), A = new Hop(nh), n3 = nh - h.nh[3], S = new Hop(gon ? 16 : 4096), D0 = new Khoi(2048), D1 = new Khoi(2048);
  for (let i = 0; i < nh; i++) A.them(X[i], Y[i], M.hh[i], M.ha[i], M.hb[i], M.hg[i], M.hm[i], M.hk[i], (X[i] * 31 + Y[i] * 17) & 255);
  if (!gon) for (let i = n3; i < nh; i++) catDay(S, tl, le, X[i] * tl - le, Y[i] * tl - le, M.ha[i] / 4, M.hb[i] / 4, M.hg[i] / 256 * PI, M.hh[i] / 10, M.hm[i], R);
  const nd = M.dn.length; let np = 0; for (let i = 0; i < nd; i++) np += M.dn[i]; const PX = gv(M.dx, np), PY = gv(M.dy, np), da = []; let o = 0;
  for (let i = 0; i < nd; i++) {
    const n = M.dn[i], P = new Float32Array(n * 2); for (let j = 0; j < n; j++, o++) { P[j * 2] = PX[o] * tl - le; P[j * 2 + 1] = PY[o] * tl - le; }
    const day = i >= h.nd[0]; (day ? D1 : D0).them(P, M.d0[i] / 10, M.d1[i] / 10, M.dm[i], M.dk[i], (i * 37) & 255); if (day && !gon) catManh(S, tl, le, P, M.d1[i] / 10, M.dm[i], R); da.push(P);
  }
  const nc = M.cr ? M.cr.length : 0, ca = new ArrayBuffer(nc * 8), cw = new Uint16Array(ca), cu = new Uint8Array(ca);
  if (nc) { const CX = gv(M.cx, nc), CY = gv(M.cy, nc), T = Array.from({ length: nc }, (_, i) => i); for (let i = nc - 1; i > 0; i--) { const j = R() * (i + 1) | 0, t = T[i]; T[i] = T[j]; T[j] = t; } for (let e = 0; e < nc; e++) { const i = T[e]; cw[e * 4] = CX[i] * 5; cw[e * 4 + 1] = CY[i] * 5; cu[e * 8 + 4] = M.cr[i]; cu[e * 8 + 5] = R() * 255; } }   // xáo thứ tự: vẽ N cây đầu là một mẫu rải đều
  let D = null; if (M.rn) { let n = 0; for (const v of M.rn) n += v; const x = gv(M.rx, n), y = gv(M.ry, n), L = []; let q = 0; for (let i = 0; i < M.rn.length; i++) { const P = []; for (let j = 0; j < M.rn[i]; j++, q++) P.push([x[q] * .1 - 1500, y[q] * .1 - 1500, 0]); L.push({ P, l: M.rl[i], w: M.rw[i] / 10 }); } D = dai(L); }
  return { h, A: A.xong(), nA: n3, S: S.xong(), D0: D0.xong(), D1: D1.xong(), C: { b: cw, n: nc }, R: D, da, d0: M.d0, d1: M.d1, dm: M.dm, dk: M.dk };
}

/* ---------- dải đường: 8 số thực/đỉnh: x,z | dọc u, nửa rộng | hướng lệch x,z (có mối nối), cao, lớp ---------- */
function dai(L) {
  let nv = 0, nt = 0; for (const r of L) { nv += r.P.length * 2; nt += (r.P.length - 1) * 6; } const f = new Float32Array(nv * 8), t = nv < 65536 ? new Uint16Array(nt) : new Uint32Array(nt); let i = 0, q = 0;
  for (const r of L) {
    const P = r.P, n = P.length, b = i; let u = 0;
    for (let k = 0; k < n; k++) {
      const p = P[k], a = P[Math.max(0, k - 1)], c = P[Math.min(n - 1, k + 1)]; let d1x = p[0] - a[0], d1y = p[1] - a[1], d2x = c[0] - p[0], d2y = c[1] - p[1]; const l1 = Math.hypot(d1x, d1y), l2 = Math.hypot(d2x, d2y); if (k) u += l1; if (l1 > 1e-4) { d1x /= l1; d1y /= l1; } else { d1x = d2x / (l2 || 1); d1y = d2y / (l2 || 1); } if (l2 > 1e-4) { d2x /= l2; d2y /= l2; } else { d2x = d1x; d2y = d1y; }
      let mx = d1x + d2x, my = d1y + d2y; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml; const cs = Math.max(.45, mx * d1x + my * d1y), nx = -my / cs, ny = mx / cs, keo = r.l < 9 && !p[2] ? r.w * .5 : 0, ex = k === 0 ? -d2x * keo : k === n - 1 ? d1x * keo : 0, ey = k === 0 ? -d2y * keo : k === n - 1 ? d1y * keo : 0;
      for (const s of [1, -1]) { f[i * 8] = p[0] + ex; f[i * 8 + 1] = -(p[1] + ey); f[i * 8 + 2] = u; f[i * 8 + 3] = r.w / 2 * s; f[i * 8 + 4] = nx * s; f[i * 8 + 5] = -ny * s; f[i * 8 + 6] = p[2]; f[i * 8 + 7] = r.l; i++; }
      if (k) { const v = b + k * 2; t[q++] = v - 2; t[q++] = v - 1; t[q++] = v; t[q++] = v; t[q++] = v - 1; t[q++] = v + 1; }
    }
  }
  return { b: f, t, n: nv };
}

/* nhà cao và nhà lớn của cả vùng: mỗi mảnh 4 km một bộ hình */
function dungXa(h, M) {
  const N = M.ha.length, X = gv(M.hx, N), Y = gv(M.hy, N), nd = M.dn.length; let np = 0; const dau = new Uint32Array(nd + 1); for (let i = 0; i < nd; i++) { dau[i] = np; np += M.dn[i]; } dau[nd] = np; const PX = gv(M.dx, np), PY = gv(M.dy, np), ra = [];
  for (const [ci, cj, b0, bn, p0, pn] of h.khoi) {
    const x0 = ci * 4000, y0 = cj * 4000, A = new Hop(Math.max(1, bn)), D = new Khoi(1024), da = [];
    for (let i = b0; i < b0 + bn; i++) A.them((X[i] * h.tl - h.le + h.goc[0] - x0 + 400) * 10, (Y[i] * h.tl - h.le + h.goc[1] - y0 + 400) * 10, M.hh[i], M.ha[i], M.hb[i], M.hg[i], M.hm[i], M.hk[i], (X[i] * 31 + Y[i] * 17) & 255);
    for (let i = p0; i < p0 + pn; i++) { const n = M.dn[i], P = new Float32Array(n * 2); for (let j = 0; j < n; j++) { P[j * 2] = PX[dau[i] + j] * h.tl - h.le + h.goc[0] - x0; P[j * 2 + 1] = PY[dau[i] + j] * h.tl - h.le + h.goc[1] - y0; } D.them(P, M.d0[i] / 10, M.d1[i] / 10, M.dm[i], M.dk[i], (Math.abs(PX[dau[i]] * 7 + PY[dau[i]] * 13)) & 255); da.push(P); }
    ra.push({ o: [x0, y0], A: A.xong(), D: D.xong(), da, d0: M.d0.slice(p0, p0 + pn), d1: M.d1.slice(p0, p0 + pn), dm: M.dm.slice(p0, p0 + pn), dk: M.dk.slice(p0, p0 + pn), b0, p0 });
  }
  return { h: { ten: h.ten }, ra };
}
function dungDat(h, M) {
  const g = (a, n, o) => { const v = gv(a, n), r = new Float32Array(n); for (let i = 0; i < n; i++) r[i] = v[i] * h.tl - h.le + o; return r; }, da = (x, y, rn, rs, m) => { let n = 0; for (const v of rn) n += v; const X = g(x, n, h.goc[0]), Y = g(y, n, h.goc[1]), ra = []; let p = 0, r = 0; for (let i = 0; i < rs.length; i++) { const V = []; for (let j = 0; j < rs[i]; j++, r++) { const c = new Float32Array(rn[r] * 2); for (let k = 0; k < rn[r]; k++, p++) { c[k * 2] = X[p]; c[k * 2 + 1] = Y[p]; } V.push(c); } ra.push({ V, m: m[i] }); } return ra; };
  let n = 0; for (const v of M.dn) n += v; const X = g(M.dx, n, h.goc[0]), Y = g(M.dy, n, h.goc[1]), Z = gv(M.dz, n), D = [], C = []; let p = 0;
  for (let i = 0; i < M.dn.length; i++) { const P = []; for (let j = 0; j < M.dn[i]; j++, p++) P.push([X[p], Y[p], Z[p] / 10]); (M.dl[i] & 32 ? C : D).push({ P, l: M.dl[i] & 31, w: M.dw[i] / 4, t: M.dt[i], xd: M.dl[i] >> 6 }); }
  return { h: { ten: h.ten }, N: da(M.nx, M.ny, M.nr, M.ns, M.nm), X: da(M.xx, M.xy, M.xr, M.xs, M.xm), K: thanCau(C), CD: dai(C.map(r => ({ P: r.P, l: r.l + (r.xd ? 20 : 0), w: r.w }))), D: dai(D.map(r => ({ P: r.P, l: r.l + (r.xd ? 20 : 0), w: r.w }))), DL: D.filter(r => r.t).map(r => ({ P: r.P.filter((_, i, a) => a.length < 9 || i % 2 === 0 || i === a.length - 1), l: r.l, t: r.t })), C };
}
/* khối rời của dự án: [{P:[x,y,...], y0, y1, m, k, s}] tính theo mét quanh gốc của cụm */
/* thân cầu, đường trên cao: thành hai bên + trụ. C: [{P:[[x,y,cao]], l, w}] */
function thanCau(C) {
  const D = new Khoi(8192);
  for (const r of C) {
    const P = r.P, n = P.length, h = r.w / 2, dau = [], B = r.l === 10 ? 1.9 : 1.25, T = r.l === 10 ? 1.1 : .85; D.no(n * 16); let u = 0, tru = 14;
    for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], c = P[Math.min(n - 1, i + 1)], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; dau.push([(c[1] - a[1]) / L, -(c[0] - a[0]) / L]); }
    for (let i = 0; i + 1 < n; i++) {
      const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) continue; const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L;
      if (Math.max(a[2], b[2]) > .6) for (const s of [1, -1]) for (const [o, y0, y1, g] of [[h + .35, -B, T, 1], [h, 0, T, -1]]) {   // mặt ngoài cao từ đáy dầm lên lan can, mặt trong chỉ phần lan can
        const X = [a[0] + dau[i][0] * o * s, a[1] + dau[i][1] * o * s, b[0] + dau[i + 1][0] * o * s, b[1] + dau[i + 1][1] * o * s], q = [D.v(X[0], Math.max(0, a[2] + y0), X[1], u, a[2] + y1, nx * s * g, ny * s * g, 0, 2, 6, 80), D.v(X[2], Math.max(0, b[2] + y0), X[3], u + L, b[2] + y1, nx * s * g, ny * s * g, 0, 2, 6, 80), D.v(X[2], b[2] + y1, X[3], u + L, b[2] + y1, nx * s * g, ny * s * g, 0, 2, 6, 80), D.v(X[0], a[2] + y1, X[1], u, a[2] + y1, nx * s * g, ny * s * g, 0, 2, 6, 80)];
        s * g > 0 ? D.t.push(q[0], q[1], q[2], q[0], q[2], q[3]) : D.t.push(q[1], q[0], q[2], q[2], q[0], q[3]);
      }
      const dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
      while (tru < u + L) { const t = (tru - u) / L, z = a[2] + (b[2] - a[2]) * t - B; tru += r.l === 10 ? 30 : 36; if (z < 2.6) continue; const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, hop = (p, q, y0, y1) => D.them([x - dx * p + nx * q, y - dy * p + ny * q, x + dx * p + nx * q, y + dy * p + ny * q, x + dx * p - nx * q, y + dy * p - ny * q, x - dx * p - nx * q, y - dy * p - ny * q], y0, y1, 2, 6, 70); D.no(64); if (h > 9) for (const s of [-1, 1]) { const e = s * h * .5; D.them([x - dx + nx * (e + 1), y - dy + ny * (e + 1), x + dx + nx * (e + 1), y + dy + ny * (e + 1), x + dx + nx * (e - 1), y + dy + ny * (e - 1), x - dx + nx * (e - 1), y - dy + ny * (e - 1)], 0, z - 1, 2, 6, 70); } else hop(.9, Math.min(1.3, h * .4), 0, z - 1); hop(1, h * .82, z - 1.2, z); }
      u += L;
    }
  }
  return D.xong();
}
function dungKhoi(L) { const D = new Khoi(1024); for (const r of L) { let P = r.P, a = 0; for (let i = 0, n = P.length / 2; i < n; i++) { const j = (i + 1) % n; a += P[i * 2] * P[j * 2 + 1] - P[j * 2] * P[i * 2 + 1]; } if (a < 0) { const q = []; for (let i = P.length - 2; i >= 0; i -= 2) q.push(P[i], P[i + 1]); P = q; } D.them(P, r.y0, r.y1, r.m, r.k, r.s); } return D.xong(); }
/* hộp rời: [[x, y, cao, dài, rộng, góc, màu, mái, loại, hạt]] mét quanh gốc cụm (trong khoảng ±200..3000 m) */
function dungHop(L) { const H = new Hop(L.length); for (const [x, y, h, a, b, g, m, mai, k, s] of L) { const n = Math.ceil(a / 60), d = a / n; for (let i = 0; i < n; i++) { const e = (i + .5) * d - a / 2; H.them((x + Math.cos(g) * e + 200) / .05, (y + Math.sin(g) * e + 200) / .05, h * 10, d * 4 + .5, b * 4 + .5, Math.round((g % PI + PI) % PI / PI * 256) & 255, m | mai << 5, k, s); } } return H.xong(); }
function chuyen(o, T) { if (!o || typeof o !== 'object') return T; if (o instanceof ArrayBuffer) T.add(o); else if (ArrayBuffer.isView(o)) T.add(o.buffer); else for (const k in o) chuyen(o[k], T); return T; }
self.onmessage = async e => {
  const { id, u, k, gon, L, b } = e.data;
  try { if (k === 'khoi' || k === 'dai' || k === 'hop') { const r = k === 'dai' ? dai(L) : k === 'hop' ? dungHop(L) : dungKhoi(L); return self.postMessage({ id, r }, [...chuyen(r, new Set())]); } const { h, M } = await tai(u, b), r = k === 'o' ? dungO(h, M, gon) : k === 'xa' ? dungXa(h, M) : dungDat(h, M); self.postMessage({ id, r }, [...chuyen(r, new Set())]); } catch (x) { self.postMessage({ id, loi: String(x && x.message || x) }); }
};
