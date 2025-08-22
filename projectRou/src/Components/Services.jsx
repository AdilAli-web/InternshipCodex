function Services() {
  return (
    <section className="min-h-[80vh] max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-center text-green-600 mb-10">
        Our Services
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "Web Design", desc: "Clean, modern, and responsive designs." },
          { title: "Development", desc: "Full-stack apps built with best practices." },
          { title: "UI/UX", desc: "Intuitive interfaces for great user experience." },
        ].map((service, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-lg text-center">
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
