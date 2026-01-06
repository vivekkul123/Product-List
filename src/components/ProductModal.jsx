function ProductModal({ product, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96 relative">
        <button
          className="absolute top-2 right-2"
          onClick={onClose}
        >
          ❌
        </button>

        <img src={product.image} className="h-40 mx-auto" />
        <h2 className="mt-4 font-bold">{product.title}</h2>
        <p className="mt-2">{product.description}</p>
        <p className="mt-2 font-bold text-green-600">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

export default ProductModal;
