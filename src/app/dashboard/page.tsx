import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  UsersRound,
} from "lucide-react";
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

export const metadata: Metadata = {
  title: "Dashboard",
};

const statistics = [
  {
    label: "Total siswa",
    value: "1.248",
    change: "+4,8%",
    description: "dibanding semester lalu",
    icon: UsersRound,
    iconStyle: "bg-blue-50 text-blue-700",
    rising: true,
  },
  {
    label: "Kelas aktif",
    value: "32",
    change: "Tahun ajaran",
    description: "2025 / 2026",
    icon: BookOpen,
    iconStyle: "bg-violet-50 text-violet-700",
  },
  {
    label: "Kehadiran hari ini",
    value: "96,4%",
    change: "+1,2%",
    description: "dibanding kemarin",
    icon: CalendarDays,
    iconStyle: "bg-emerald-50 text-emerald-700",
    rising: true,
  },
  {
    label: "Tenaga pengajar",
    value: "68",
    change: "4 jurusan",
    description: "terdaftar aktif",
    icon: GraduationCap,
    iconStyle: "bg-amber-50 text-amber-700",
  },
];

const attendance = [
  { day: "Sen", value: 83 },
  { day: "Sel", value: 94 },
  { day: "Rab", value: 89 },
  { day: "Kam", value: 98 },
  { day: "Jum", value: 76 },
  { day: "Sab", value: 62 },
  { day: "Min", value: 38 },
];

const activities = [
  {
    initials: "NA",
    name: "Nadia Aprilia",
    detail: "Mengajukan izin sakit",
    className: "XI RPL 1",
    time: "08.42",
    color: "bg-rose-100 text-rose-700",
  },
  {
    initials: "AF",
    name: "Ahmad Fauzan",
    detail: "Presensi masuk",
    className: "X TKJ 1",
    time: "08.35",
    color: "bg-blue-100 text-blue-700",
  },
  {
    initials: "SP",
    name: "Sarah Putri",
    detail: "Mengajukan izin kegiatan",
    className: "X RPL 1",
    time: "08.18",
    color: "bg-violet-100 text-violet-700",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-primary">
              Tahun ajaran 2025 / 2026
            </p>
            <Badge variant="outline">Data contoh</Badge>
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Selamat datang, Admin
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Berikut ringkasan aktivitas sekolah hari ini.
          </p>
        </div>
        <Button nativeButton={false} render={<Link href="/kelas" />}>
          Lihat daftar kelas
          <ArrowRight aria-hidden="true" />
        </Button>
      </section>

      <section
        aria-label="Ringkasan sekolah"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {statistics.map((statistic) => {
          const Icon = statistic.icon;
          const TrendIcon = statistic.rising ? ArrowUpRight : ArrowDownRight;

          return (
            <Card key={statistic.label} className="gap-4 py-5">
              <CardHeader className="flex-row items-start justify-between gap-3 px-5">
                <div>
                  <CardDescription>{statistic.label}</CardDescription>
                  <CardTitle className="mt-2 text-2xl font-semibold">
                    {statistic.value}
                  </CardTitle>
                </div>
                <div
                  className={`flex size-10 items-center justify-center rounded-xl ${statistic.iconStyle}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>
              </CardHeader>
              <CardContent className="flex items-center gap-2 px-5 text-xs text-muted-foreground">
                {statistic.rising ? (
                  <span className="inline-flex items-center gap-0.5 font-medium text-emerald-700">
                    <TrendIcon className="size-3.5" aria-hidden="true" />
                    {statistic.change}
                  </span>
                ) : (
                  <span className="font-medium text-foreground">
                    {statistic.change}
                  </span>
                )}
                <span>{statistic.description}</span>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>Kehadiran siswa</CardTitle>
              <CardDescription className="mt-1">
                Rekap kehadiran selama satu minggu
              </CardDescription>
            </div>
            <Badge variant="secondary">Minggu ini</Badge>
          </CardHeader>
          <CardContent>
            <div
              className="flex h-56 items-end justify-between gap-3 pt-5"
              role="img"
              aria-label="Grafik kehadiran: Senin 83%, Selasa 94%, Rabu 89%, Kamis 98%, Jumat 76%, Sabtu 62%, Minggu 38%"
            >
              {attendance.map((item, index) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <span className="text-xs text-muted-foreground">
                    {item.value}%
                  </span>
                  <div className="flex h-40 w-full items-end rounded-t-md bg-muted/70">
                    <div
                      className={`w-full rounded-t-md ${
                        index === 3 ? "bg-primary" : "bg-primary/35"
                      }`}
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>Kelas teratas</CardTitle>
              <CardDescription className="mt-1">
                Kelas dengan jumlah siswa terbanyak
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href="/kelas" />}
              aria-label="Lihat semua kelas"
            >
              Semua
              <ArrowRight aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-5">
            {daftarKelas.slice(0, 3).map((kelas) => (
              <Link
                key={kelas.id}
                href={`/kelas/${kelas.id}`}
                className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${kelas.warna}`}
                >
                  <BookOpen className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{kelas.nama}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {kelas.waliKelas}
                  </p>
                </div>
                <span className="text-sm font-medium">
                  {kelas.jumlahSiswa}{" "}
                  <span className="font-normal text-muted-foreground">siswa</span>
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-start justify-between">
          <div>
            <CardTitle>Aktivitas terbaru</CardTitle>
            <CardDescription className="mt-1">
              Pembaruan data siswa dan presensi
            </CardDescription>
          </div>
          <Button variant="outline" size="sm">
            Hari ini
          </Button>
        </CardHeader>
        <CardContent className="divide-y">
          {activities.map((activity) => (
            <div
              key={`${activity.name}-${activity.time}`}
              className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0 sm:flex-nowrap"
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${activity.color}`}
              >
                {activity.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{activity.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {activity.detail}
                </p>
              </div>
              <Badge variant="outline">{activity.className}</Badge>
              <span className="w-12 text-right text-xs text-muted-foreground">
                {activity.time}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
