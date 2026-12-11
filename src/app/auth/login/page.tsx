import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4">
      <section className="w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-8 text-center shadow-xl shadow-blue-100/70 backdrop-blur-sm">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Login
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Halaman login akan dilanjutkan pada materi berikutnya.
        </p>
        <Link
          href="/auth/register"
          className="mt-6 inline-flex text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Kembali ke Register
        </Link>
      </section>
    </main>
  );
}
