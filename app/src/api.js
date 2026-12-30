import demoPackages from "../../data/packages.json";

function demoDates() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() + 3);
  while (start.getDay() !== 5) start.setDate(start.getDate() + 1);
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i * 7);
    return d.toISOString().slice(0, 10);
  });
}

function demoResponse(path, body) {
  if (path === "/config") return { llm: false, whatsapp: false };
  if (path === "/login") return { nama: body instanceof FormData ? body.get("nama") || "Teman" : "Teman", wajah: "dilewati" };
  if (path === "/paket") return demoPackages;
  const detail = /^\/paket\/(\d+)$/.exec(path);
  if (detail) {
    const paket = demoPackages.find((p) => p.id === Number(detail[1]));
    if (!paket) return null;
    return { ...paket, jadwal: demoDates().map((tanggal) => ({ tanggal, sisa: paket.kuota })) };
  }
  if (path === "/chat") return { reply: "Ini mode demo. Paket dan jadwal sudah bisa dijelajahi; pemesanan belum tersimpan ke server.", links: [], paket_ids: [] };
  if (path === "/booking") {
    const paket = demoPackages.find((p) => p.id === Number(body?.package_id));
    return {
      kode: "NT-DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      total: (paket?.harga ?? 0) * Number(body?.jumlah_tiket ?? 1),
      wa_url: null,
      demo: true,
    };
  }
  return null;
}

export async function api(path, { body, headers, ...opt } = {}) {
  const form = body instanceof FormData;
  let res;
  try {
    res = await fetch("/api" + path, {
      ...opt,
      headers: { ...(body && !form ? { "Content-Type": "application/json" } : {}), ...headers },
      body: body && !form ? JSON.stringify(body) : body,
    });
  } catch {
    const demo = demoResponse(path, body);
    if (demo !== null) return demo;
    throw new Error("Server tidak terjangkau. Periksa koneksi lalu coba lagi.");
  }
  if (!res.ok) {
    const demo = demoResponse(path, body);
    if (demo !== null) return demo;
    const d = (await res.json().catch(() => ({}))).detail;
    throw new Error(typeof d === "string" ? d : "Periksa kembali isian yang ditandai.");
  }
  return res.json();
}

export const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
export const tanggal = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* mode privat */ } },
};
