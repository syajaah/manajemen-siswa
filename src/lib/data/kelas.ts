export type Kelas = {
  id: string;
  nama: string;
  tingkat: string;
  jurusan: string;
  waliKelas: string;
  jumlahSiswa: number;
  warna: string;
};

export const daftarKelas: Kelas[] = [
  {
    id: "x-rpl-1",
    nama: "X RPL 1",
    tingkat: "Kelas X",
    jurusan: "Rekayasa Perangkat Lunak",
    waliKelas: "Dina Pratiwi, S.Kom.",
    jumlahSiswa: 32,
    warna: "bg-blue-100 text-blue-700",
  },
  {
    id: "xi-rpl-1",
    nama: "XI RPL 1",
    tingkat: "Kelas XI",
    jurusan: "Rekayasa Perangkat Lunak",
    waliKelas: "Rizky Maulana, S.Kom.",
    jumlahSiswa: 30,
    warna: "bg-violet-100 text-violet-700",
  },
  {
    id: "x-tkj-1",
    nama: "X TKJ 1",
    tingkat: "Kelas X",
    jurusan: "Teknik Komputer dan Jaringan",
    waliKelas: "Siti Rahmawati, S.Pd.",
    jumlahSiswa: 34,
    warna: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "xi-tkj-1",
    nama: "XI TKJ 1",
    tingkat: "Kelas XI",
    jurusan: "Teknik Komputer dan Jaringan",
    waliKelas: "Budi Santoso, S.Kom.",
    jumlahSiswa: 31,
    warna: "bg-amber-100 text-amber-700",
  },
];
