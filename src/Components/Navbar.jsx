import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) =>
    `relative pb-1 ${
      isActive
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-500"
    }`;

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Afridi Vision</h1>
        <div className="flex gap-8 text-lg">
          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
