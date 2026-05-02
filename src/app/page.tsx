import Ideas from "@/components/Ideas";

export default function Home() {
  return (
    <div>
      <section className="text-center p-10">
        <h1 className="text-4xl font-bold text-indigo-600">
          StartupNestX 🚀
        </h1>
        <p className="text-gray-600 mt-2">
          Explore innovative startup ideas and opportunities.
        </p>
      </section>

      <Ideas />
    </div>
  );
}