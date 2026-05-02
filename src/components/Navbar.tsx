"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-xl font-bold text-indigo-600">StartupNestX</h1>

      <div className="flex gap-6">
        <Link href="/">Ideas</Link>
        <Link href="/about">Vision</Link>
        <Link href="/contact">Pitch</Link>
      </div>
    </nav>
  );
}