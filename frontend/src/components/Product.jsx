function Product({ product }) {
  return (
    <div className="max-w-sm rounded-lg border border-gray-200 bg-white p-5 shadow-md transition hover:shadow-xl hover:-translate-y-1">
      <img
        src={product.image}
        alt={product.title}
        className="mx-auto h-48 w-full object-contain"
      />

      <h2 className="mt-4 text-lg font-semibold line-clamp-2">
        {product.title}
      </h2>

      <p className="mt-2 text-sm text-gray-500 capitalize">
        {product.category}
      </p>

      <p className="mt-3 text-xl font-bold text-green-600">
        ${product.price}
      </p>

      <p className="mt-3 text-sm text-gray-600 line-clamp-3">
        {product.description}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-yellow-500">
          ⭐ {product.rating.rate}
        </span>

        <span className="text-sm text-gray-500">
          ({product.rating.count} reviews)
        </span>
      </div>

      <button className="mt-5 w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700">
        Buy Now
      </button>
    </div>
  );
}

export default Product;