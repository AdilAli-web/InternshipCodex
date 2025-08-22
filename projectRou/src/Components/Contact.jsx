function Contact() {
  return (
    <section className="min-h-[80vh] flex justify-center items-center px-6">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-red-600">Contact Us</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Your Name" className="p-3 border rounded-lg" />
          <input type="email" placeholder="Your Email" className="p-3 border rounded-lg" />
          <textarea placeholder="Your Message" className="p-3 border rounded-lg h-32"></textarea>
          <button className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
