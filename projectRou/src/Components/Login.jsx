function Login() {
  return (
    <section className="min-h-[80vh] flex justify-center items-center px-6">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Login</h2>
        <form className="flex flex-col gap-4">
          <input type="email" placeholder="Email" className="p-3 border rounded-lg" />
          <input type="password" placeholder="Password" className="p-3 border rounded-lg" />
          <button className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account? <a href="#" className="text-blue-600">Sign Up</a>
        </p>
      </div>
    </section>
  );
}

export default Login;
