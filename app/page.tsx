import Image from "next/image";

const projects = [
  { title: "Weather App", category: "Web Development", image: "/weather.png" },
  { title: "Price Predictor", category: "Machine Learning", image: "/price.png" },
];

export default function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold uppercase">Featured Projects</h1>
      <p className="mb-10 text-gray-500">Explore my work</p>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="group">
            <p className="text-sm uppercase text-gray-500">{p.category}</p>
            <h2 className="mb-3 text-2xl font-semibold">{p.title}</h2>
            <div className="overflow-hidden rounded-xl">
              <Image
                src={p.image}
                alt={p.title}
                width={800}
                height={500}
                className="aspect-video object-cover transition group-hover:scale-105"
              />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}