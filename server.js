// Nama : Ahmad Zaky Mubarok
// NIM  : 25903460036
// Tugas: Latihan Mandiri - API Perpustakaan (Pemrograman Web Pertemuan 10)

const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ===== Struktur data (array of object) =====
let buku = [
  { id: 1, judul: "Laskar Pelangi", penulis: "Andrea Hirata", stok: 5 },
  { id: 2, judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", stok: 3 },
  { id: 3, judul: "Negeri 5 Menara", penulis: "Ahmad Fuadi", stok: 7 }
];
let nextId = 4;

// ===== Validasi input (di server) =====
// judul & penulis: string tidak kosong, stok: bilangan bulat >= 0
const validasi = d =>
  d &&
  typeof d.judul === "string" && d.judul.trim() !== "" &&
  typeof d.penulis === "string" && d.penulis.trim() !== "" &&
  typeof d.stok === "number" && Number.isInteger(d.stok) && d.stok >= 0;

// ===== READ: semua buku =====
app.get("/buku", (req, res) => {
  res.json(buku);
});

// ===== READ: buku berdasarkan ID =====
app.get("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const b = buku.find(b => b.id === id);
  if (!b) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  res.json(b);
});

// ===== CREATE =====
app.post("/buku", (req, res) => {
  if (!validasi(req.body))
    return res.status(400).json({ pesan: "Input salah: judul & penulis wajib teks, stok bilangan bulat >= 0" });
  const { judul, penulis, stok } = req.body;
  const data = { id: nextId++, judul: judul.trim(), penulis: penulis.trim(), stok };
  buku.push(data);
  res.status(201).json({ pesan: "Berhasil ditambahkan", data });
});

// ===== UPDATE =====
app.put("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const i = buku.findIndex(b => b.id === id);
  if (i === -1) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  if (!validasi(req.body))
    return res.status(400).json({ pesan: "Input salah: judul & penulis wajib teks, stok bilangan bulat >= 0" });
  const { judul, penulis, stok } = req.body;
  buku[i] = { id, judul: judul.trim(), penulis: penulis.trim(), stok };
  res.json({ pesan: "Berhasil diubah", data: buku[i] });
});

// ===== DELETE =====
app.delete("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!buku.find(b => b.id === id))
    return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  buku = buku.filter(b => b.id !== id);
  res.json({ pesan: "Berhasil dihapus" });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
