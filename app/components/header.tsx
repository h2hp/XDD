import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <header className="w-full bg-neutral-900 text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">Coffee</h1>

        <nav className="flex gap-6 text-sm">
          <Link href="/main" className="hover:text-amber-400">Главная</Link>
          <Link href="/menu" className="hover:text-amber-400">Меню</Link>
          <Link href="/about" className="hover:text-amber-400">О нас</Link>
          <Link href="/info" className="hover:text-amber-400">Адрес</Link>
        </nav>
      </div>
    </header>
  );
}


