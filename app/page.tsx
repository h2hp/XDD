import Link from "next/link";

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      
      <div>
        <h2 className="text-4xl font-bold mb-4">
          Coffee
        </h2>
        <p className="text-neutral-600 mb-6">
          Кофе
        </p>
        <Link
          href="/menu"
          className="inline-block bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition"
        >
          Перейти в меню
        </Link>
      </div>

      <div className="h-64 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 font-semibold">
        Промо-кофе
      </div>

    </section>
  );
}