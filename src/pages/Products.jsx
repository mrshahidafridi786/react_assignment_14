import { Link, NavLink, Routes, Route } from "react-router-dom";
import { products } from "../Components/products";

function Card({ product }) {
  return (
    <div className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="overflow-hidden rounded-t-[1.75rem] bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-950">
            {product.name}
          </h2>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            ${product.price}
          </span>
        </div>
        <p className="mt-4 text-slate-600">{product.description}</p>
        <Link
          to={`/product/${product.id}`}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-sky-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

function AllProducts() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <Card key={p.id} product={p} />
      ))}
    </div>
  );
}

function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {featured.map((p) => (
        <Card key={p.id} product={p} />
      ))}
    </div>
  );
}

export default function Products() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <NavLink
          to=""
          end
          className={({ isActive }) =>
            `rounded-full px-5 py-3 text-sm font-semibold transition duration-200 ${
              isActive
                ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`
          }
        >
          All
        </NavLink>
        <NavLink
          to="featured"
          className={({ isActive }) =>
            `rounded-full px-5 py-3 text-sm font-semibold transition duration-200 ${
              isActive
                ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`
          }
        >
          Featured
        </NavLink>
      </div>

      <Routes>
        <Route path="/" element={<AllProducts />} />
        <Route path="featured" element={<FeaturedProducts />} />
      </Routes>
    </div>
  );
}
