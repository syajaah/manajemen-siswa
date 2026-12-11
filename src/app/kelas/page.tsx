import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { daftarKelas } from "@/lib/data/kelas";

export const metadata: Metadata = {
  title: "Kelas",
};

export default function KelasPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
      <section>
        <p className="text-sm font-medium text-primary">Data akademik</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Daftar kelas
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Lihat informasi kelas dan wali kelas.
        </p>
      </section>

      <section
        aria-label="Daftar kelas"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {daftarKelas.map((kelas) => (
          <Link
            key={kelas.id}
            href={`/kelas/${kelas.id}`}
            className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="h-full transition-shadow group-hover:shadow-md">
              <CardHeader className="flex-row items-start justify-between">
                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${kelas.warna}`}
                >
                  <BookOpen className="size-5" aria-hidden="true" />
                </div>
                <Badge variant="secondary">{kelas.tingkat}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <CardTitle>{kelas.nama}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {kelas.jurusan}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t pt-4 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <UsersRound className="size-4" aria-hidden="true" />
                    {kelas.jumlahSiswa} siswa
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    Detail
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
      <p className="text-xs text-muted-foreground">
        Data yang ditampilkan merupakan contoh untuk demonstrasi modul.
      </p>
    </div>
  );
}
