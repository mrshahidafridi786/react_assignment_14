export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-extrabold text-gray-800">
        Welcome to Afridi Vision 🚀
      </h1>
      <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">
        Discover premium products with modern design and smooth experience.
      </p>
      <div className="mt-8">
        <a
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition"
        >
          Explore Products
        </a>
      </div>
    </div>
  );
}
