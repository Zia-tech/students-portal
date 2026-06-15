// src/components/About.jsx
export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 text-white"
    >
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/a.jpg')] bg-cover bg-center"></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/30"></div>

      {/* Content */}
      

        {/* Text Content */}
        <div className="bg-white p-8 rounded-lg shadow-lg relative z-10 max-w-4xl mx-auto text-center">
  <h2 className="text-4xl font-bold text-black text-center mb-4">About Us</h2>
  <p className="text-black mb-6">
           The Student Portal is a modern platform created to make academic life easier and more organized. It brings together everything students need in one place — from managing courses and assignments to checking exam schedules, tracking grades, and staying connected with teachers and classmates. With a secure login and personalized dashboard, the portal ensures that every student can access their academic records, important updates, and communication tools quickly and efficiently. Our vision is to provide a central hub that supports learning, growth, and collaboration, making education smarter and more accessible for everyone.
          </p>
          
        </div>
      
    </section>
  );
}
