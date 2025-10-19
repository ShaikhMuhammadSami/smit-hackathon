import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LandingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const idea = location.state?.idea || "Your Idea";
  const messages = location.state?.messages || []; // Hidden, saved for restore

  // Static Unsplash images (Google images use directly is not recommended)
  const featureImages = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1581091215363-70cb1e7487e4?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600880292089-90eebd3a63a0?auto=format&fit=crop&w=400&q=80"
  ];
  const aboutImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="flex flex-col min-h-screen font-[Poppins] bg-gray-50">
      {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50 flex-wrap">
        <h1 className="text-2xl font-bold">🌟 {idea}</h1>
        <div className="flex gap-4 items-center flex-wrap mt-2 sm:mt-0">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <button
            onClick={() => navigate("/searchSection", { state: { restoredMessages: messages } })}
            className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Go Back
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-100 to-purple-100 flex flex-col md:flex-row items-center justify-between p-8 md:p-16 gap-6">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">{idea}</h2>
          <p className="text-gray-700 mb-6 text-lg md:text-xl">
            This landing page is generated dynamically from your idea. Fully responsive, modern design with professional visuals.
          </p>
        </div>
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          {aboutImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`About ${idx + 1}`}
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="p-8 md:p-16 bg-white">
        <h3 className="text-3xl font-bold mb-8 text-center">Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featureImages.map((img, idx) => (
            <div key={idx} className="p-6 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-xl shadow-lg hover:scale-105 transition transform text-white">
              <img src={img} alt={`Feature ${idx + 1}`} className="mb-4 rounded w-full h-40 object-cover" />
              <h4 className="font-bold mb-2 text-xl">{["Modern Design","Easy to Use","Customizable"][idx]}</h4>
              <p>
                {[
                  "Fully responsive, sleek, and professional design.",
                  "Easy setup and smooth navigation.",
                  "Edit content, colors, and images to match your vision."
                ][idx]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="p-8 md:p-16 bg-purple-50 text-center">
        <h3 className="text-3xl font-bold mb-4">About This Website</h3>
        <p className="max-w-2xl mx-auto text-gray-700 text-lg">
          This website is dynamically generated from your idea: "{idea}". Your chat messages are hidden here but saved for when you return.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-8 md:p-16 bg-white text-center">
        <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
        <p className="text-gray-700 mb-6 text-lg">Have questions? Get in touch!</p>
        <button
          onClick={() => navigate("/searchSection", { state: { restoredMessages: messages } })}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
        >
          Go Back
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white p-6 text-center">
        &copy; {new Date().getFullYear()} {idea}. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
