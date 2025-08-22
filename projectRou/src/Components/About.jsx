function About() {
  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto px-6">
      <img
        src="https://source.unsplash.com/500x400/?team,office"
        alt="About us"
        className="rounded-2xl shadow-lg"
      />
      <div className="text-center md:text-left">
        <h2 className="text-4xl font-bold text-purple-600 mb-4">About Us</h2>
        <p className="text-gray-700 text-lg">
          We are a creative team building modern web applications with
          simplicity, speed, and style. Our goal is to make every website
          responsive and user-friendly.
          I hope you enjoy my work and find it useful for your projects.
          .
        </p>
      </div>
    </section>
  );
}

export default About;
