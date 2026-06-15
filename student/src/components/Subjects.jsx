// src/components/Skills.jsx
export default function Skills() {
  const skills = [
    "English",
    "Malayalam",
    "Mathematics",
    "Social Science",
    "Information Technology",
    "Biology",
    "Physics",
    "Chemistry",
    
  ];

  return (
    <section id="skills" className="relative py-20 text-black">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/sub.jpg')] bg-cover bg-center"></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-10"> Subjects</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((subject, index) => (
            <div
              key={index}
              className="bg-black/80 p-6 rounded-lg shadow hover:bg-black/50 transition text-gray-200 font-semibold"
            >
              {subject}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
