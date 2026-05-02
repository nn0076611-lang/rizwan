import Image from "next/image";

export default function Ideas() {
  const ideas = [
    {
      title: "AI Resume Builder",
      desc: "Generate smart resumes instantly",
      img: "/idea1.jpg",
    },
    {
      title: "Smart Grocery App",
      desc: "AI-based shopping assistant",
      img: "/idea2.jpg",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6">
      {ideas.map((idea, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow hover:shadow-lg transition"
        >
          <Image
            src={idea.img}
            alt={idea.title}
            width={500}
            height={300}
            className="rounded-t-xl object-cover"
          />

          <div className="p-4">
            <h2 className="text-xl font-semibold">{idea.title}</h2>
            <p className="text-gray-600">{idea.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}