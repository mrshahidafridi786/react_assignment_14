import { useParams, Link } from "react-router-dom";
import { products } from "../Components/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h1 className="text-red-500">Product not found</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow rounded-2xl p-6 grid md:grid-cols-2 gap-6">
      <img src={product.image} alt={product.name} className="rounded-xl" />

      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-xl text-blue-600 font-semibold">
          ${product.price}
        </p>
        <p className="mt-4 text-gray-600">{product.description}</p>

        <Link
          to="/products"
          className="inline-block mt-6 bg-gray-200 px-5 py-2 rounded-lg"
        >
          ← Back
        </Link>
      </div>
    </div>
  );
}
