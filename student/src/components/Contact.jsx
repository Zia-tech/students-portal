// src/components/Contact.jsx
export default function Contact() {
  return (
    <section id="contact" className="relative py-10 text-black">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/c.jpg')] bg-cover bg-center"></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form className="bg-white/90 p-8 rounded-lg shadow-lg space-y-4">
         <h3 className="text-2xl font-semibold text-center mb-4">Send Your Enquiries!</h3>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded border border-gray-400 bg-transparent text-black placeholder-gray-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded border border-gray-400 bg-transparent text-black placeholder-gray-400"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 rounded border border-gray-400 bg-transparent text-black placeholder-gray-400"
            />
            <textarea
              placeholder="Message"
              className="w-full p-3 rounded border border-gray-400 bg-transparent text-black placeholder-gray-400 h-32"
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-black text-white font-semibold rounded-lg shadow hover:bg-gray-500 transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="bg-white/90 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Let’s Connect</h3>
            <p className="text-black-300 mb-6">
             The Student Portal is a centralized platform that simplifies academics, communication, and growth for every student.
            </p>
            <ul className="space-y-3 text-black-200">
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:studentportal841@gmail.com" className="hover:text-black">
                  studentportal841@gmail.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a href="tel:+919847434301" className="hover:text-black">
                  +91 9847434301
                </a>
              </li>
              <li>
                <strong>LinkedIn:</strong>{" "}
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black"
                >
                  linkedin.com
                </a>
              </li>
             
              <li>
                <strong>Instagram:</strong>{" "}
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black"
                >
                  instagram.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
