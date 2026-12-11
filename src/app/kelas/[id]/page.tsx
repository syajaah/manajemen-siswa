import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, BookOpen, GraduationCap, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { daftarKelas } from "@/lib/data/kelas";

type KelasDetailProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return daftarKelas.map((kelas) => ({ id: kelas.id }));
}

export async function generateMetadata({
  params,
}: KelasDetailProps): Promise<Metadata> {
  const { id } = await params;
  const kelas = daftarKelas.find((item) => item.id === id);

  return {
    title: kelas ? kelas.nama : "Kelas tidak ditemukan",
  };
}

export default function KelasDetailPage({ params }: KelasDetailProps) {
  return (
    <Suspense fallback={<div className="min-h-[40vh]" />}>
      <KelasDetailContent params={params} />
    </Suspense>
  );
}

async function KelasDetailContent({ params }: KelasDetailProps) {
  const { id } = await params;
  const kelas = daftarKelas.find((item) => item.id === id);

  if (!kelas) {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div>
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/kelas" />}
        >
          <ArrowLeft aria-hidden="true" />
          Kembali ke daftar kelas
        </Button>
        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary">Detail kelas</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {kelas.nama}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {kelas.jurusan}
            </p>
          </div>
          <Badge variant="secondary">{kelas.tingkat}</Badge>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center gap-3">
            <div
              className={`flex size-10 items-center justify-center rounded-xl ${kelas.warna}`}
            >
              <UsersRound className="size-5" aria-hidden="true" />
            </div>
            <div>
              <CardDescription>Jumlah siswa</CardDescription>
              <CardTitle className="mt-1">{kelas.jumlahSiswa} siswa</CardTitle>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <GraduationCap className="size-5" aria-hidden="true" />
            </div>
            <div>
              <CardDescription>Wali kelas</CardDescription>
              <CardTitle className="mt-1 text-base">{kelas.waliKelas}</CardTitle>
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <BookOpen className="size-5" aria-hidden="true" />
            </div>
            <div>
              <CardDescription>Jurusan</CardDescription>
              <CardTitle className="mt-1 text-base">{kelas.jurusan}</CardTitle>
            </div>
          </CardHeader>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Informasi kelas</CardTitle>
          <CardDescription>
            Ringkasan data untuk kelas {kelas.nama}.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-muted/60 p-4">
            <p className="text-sm text-muted-foreground">Tahun ajaran</p>
            <p className="mt-1 font-medium">2025 / 2026</p>
          </div>
          <div className="rounded-lg bg-muted/60 p-4">
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="mt-1 font-medium">Aktif</p>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Data siswa belum terhubung ke database dan ditampilkan sebagai contoh.
      </p>
    </div>
  );
}
