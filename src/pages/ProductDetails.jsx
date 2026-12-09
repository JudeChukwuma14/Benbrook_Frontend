import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getOneProduct } from "../api/productApi";


export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setCartMessage("");

        const data = await getOneProduct(id);

        if (!active) return;

        setProduct(data.data);
        setSelectedImage(0);
        setQuantity(1);
      } catch (error) {
        if (active) setError("Unable to fetch product");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProduct();

    return () => {
      active = false;
    };
  }, [id]);

  function addToCart() {
    if (!product || product.stock <= 0) return;

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = cart.find(
      (item) => item._id === product._id
    );

    if (
      (existingProduct?.quantity || 0) + quantity >
      product.stock
    ) {
      setCartMessage("Stock limit reached");
      return;
    }

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.push({
        _id: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0],
        quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    setCartMessage("Product added to cart successfully");
  }

  // Responsive loading skeleton
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 animate-pulse">

          <div className="space-y-4">
            <div className="aspect-square bg-gray-200 rounded-xl" />

            <div className="flex gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-lg"
                />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="h-4 w-1/4 bg-gray-200 rounded" />
            <div className="h-8 w-3/4 bg-gray-200 rounded" />
            <div className="h-5 w-1/2 bg-gray-200 rounded" />
            <div className="h-10 w-1/3 bg-gray-200 rounded" />
            <div className="h-28 bg-gray-200 rounded" />
            <div className="h-12 bg-gray-200 rounded" />
          </div>

        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-gray-600">
          {error || "Product not found"}
        </p>

        <Link
          to="/products"
          className="inline-block mt-4 text-peachy-blue-500"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">

      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-8">
        <Link to="/" className="hover:text-peachy-blue-500">
          Home
        </Link>

        <span>/</span>

        <Link
          to="/products"
          className="hover:text-peachy-blue-500"
        >
          Products
        </Link>

        <span>/</span>

        <span className="text-peachy-blue-600">
          Product Details
        </span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">

        {/* Image Gallery */}
        <div className="min-w-0 space-y-3 sm:space-y-4">

          {/* Main Image */}
          <div className="w-full aspect-square max-h-125 bg-gray-50 border border-gray-100 rounded-xl p-4 sm:p-6 lg:p-8">

            {product.images?.length > 0 ? (
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No image available
              </div>
            )}

          </div>

          {/* Scrollable Image Thumbnails */}
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">

            {product.images?.map((image, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setSelectedImage(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={selectedImage === index}
                className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24
                  p-2 border-2 rounded-lg transition
                  ${selectedImage === index
                    ? "border-peachy-blue-500"
                    : "border-gray-200 hover:border-peachy-blue-400"
                  }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}

          </div>
        </div>

        {/* Product Information */}
        <div className="min-w-0 space-y-4 sm:space-y-5">

          {/* Category */}
          <p className="text-xs sm:text-sm font-medium text-peachy-blue-500">
            {product.category}
          </p>

          {/* Name */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 wrap-break-word">
            {product.name}
          </h1>

          {/* Brand */}
          <p className="text-sm text-gray-500 wrap-break-word">
            {product.brandName}
          </p>

          {/* Price */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-peachy-blue-600">
            ₦{product.price.toLocaleString()}
          </h2>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"
                }`}
            />

            <span
              className={`text-sm ${inStock ? "text-green-600" : "text-red-500"
                }`}
            >
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <hr className="border-gray-200" />

          {/* Specifications */}
          <div className="space-y-3 text-sm">

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Product Form
              </span>

              <span className="font-medium text-right wrap-break-word min-w-0">
                {product.productForm}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Container Type
              </span>

              <span className="font-medium text-right wrap-break-word min-w-0">
                {product.containerType}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Availability
              </span>

              <span className="font-medium">
                {product.stock} available
              </span>
            </div>

          </div>

          <hr className="border-gray-200" />

          {/* Quantity and Cart */}
          <div className="flex flex-col lg:flex-row gap-3">

            {/* Quantity */}
            <div className="flex items-center justify-between lg:w-36 shrink-0 border border-gray-300 rounded-lg overflow-hidden">

              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((prev) => prev - 1)}
                disabled={quantity <= 1 || !inStock}
                className="px-4 py-3 hover:bg-gray-100 disabled:opacity-40"
              >
                −
              </button>

              <span className="px-4 font-medium">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((prev) => prev + 1)}
                disabled={quantity >= product.stock || !inStock}
                className="px-4 py-3 hover:bg-gray-100 disabled:opacity-40"
              >
                +
              </button>

            </div>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={addToCart}
              disabled={!inStock}
              className="w-full flex-1 rounded-lg px-5 py-3.5
                text-sm sm:text-base font-medium text-white
                bg-peachy-blue-500 hover:bg-peachy-blue-600
                disabled:bg-peachy-blue-400
                disabled:opacity-50
                disabled:cursor-not-allowed transition"
            >
              {inStock ? "Add to Cart" : "Out of Stock"}
            </button>

          </div>

          {/* Cart Message */}
          {cartMessage && (
            <p
              role="status"
              className={`text-sm ${cartMessage === "Stock limit reached"
                ? "text-red-500"
                : "text-green-600"
                }`}
            >
              {cartMessage}
            </p>
          )}

        </div>
      </div>

      {/* Description */}
      <section className="mt-8 sm:mt-10 lg:mt-14 border-t border-gray-200 pt-5 sm:pt-8">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-3">
          Product Description
        </h2>

        <p className="text-sm sm:text-base text-gray-600 leading-7 whitespace-pre-line wrap-break-word">
          {product.description}
        </p>

      </section>

    </main>
  );
}