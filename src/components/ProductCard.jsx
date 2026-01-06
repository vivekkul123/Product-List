function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="border p-4 rounded shadow hover:scale-105 transition cursor-pointer"
    >
      <img src={product.image} className="h-40 mx-auto" />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-green-600 font-bold">${product.price}</p>
    </div>
  );
}

export default ProductCard;
