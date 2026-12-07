import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Heart,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import fallbackImage from "../assets/images/bg1.jpg";
import {
  getDummyProductById,
  getRelatedDummyProducts,
} from "../data/dummyProducts";

const STORAGE_CART_KEY = "benbrook_cart";
const STORAGE_FAV_KEY = "benbrook_favorites";

const readStoredList = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeStoredList = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
};

const RatingStars = ({ rating, size = 16 }) => {
  const rounded = Math.round(rating);
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          size={size}
          className={
            idx < rounded
              ? "fill-amber-400 text-amber-400"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
};

const ProductDetailsContent = ({ product }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || "",
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const [favorites, setFavorites] = useState(() =>
    readStoredList(STORAGE_FAV_KEY),
  );
  const [cartAdded, setCartAdded] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Local dummy review submission state
  const [customReviews, setCustomReviews] = useState([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const shareContainerRef = useRef(null);
  const tabsSectionRef = useRef(null);
  const toastTimerRef = useRef(null);
  const cartTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const images = product.images?.length
    ? product.images
    : [{ url: fallbackImage, alt: product.name, label: "Product View" }];
  const activeImage = images[activeImageIndex] || images[0];

  const isFavorite = favorites.includes(product._id);
  const relatedProducts = getRelatedDummyProducts(product._id);
  const allReviews = [...customReviews, ...(product.reviews || [])];
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product._id]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        shareContainerRef.current &&
        !shareContainerRef.current.contains(event.target)
      ) {
        setShareMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        setSizeGuideOpen(false);
        setShareMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (cartTimerRef.current) clearTimeout(cartTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showToast = (message, showCartLink = false) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, showCartLink });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleImageError = (event) => {
    if (event.currentTarget.src !== fallbackImage) {
      event.currentTarget.src = fallbackImage;
    }
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > product.stock) return product.stock;
      return next;
    });
  };

  const handleAddToCart = (itemToAdd = product, qty = quantity) => {
    const currentCart = readStoredList(STORAGE_CART_KEY);
    const colorChoice =
      itemToAdd._id === product._id
        ? selectedColor
        : itemToAdd.colors?.[0]?.name || "Default";
    const sizeChoice =
      itemToAdd._id === product._id
        ? selectedSize
        : itemToAdd.sizes?.[0] || "One Size";

    const existingIndex = currentCart.findIndex(
      (entry) =>
        entry._id === itemToAdd._id &&
        entry.color === colorChoice &&
        entry.size === sizeChoice,
    );

    if (existingIndex >= 0) {
      currentCart[existingIndex] = {
        ...currentCart[existingIndex],
        quantity: currentCart[existingIndex].quantity + qty,
      };
    } else {
      currentCart.push({
        _id: itemToAdd._id,
        name: itemToAdd.name,
        price: itemToAdd.price,
        image: itemToAdd.images?.[0]?.url || fallbackImage,
        color: colorChoice,
        size: sizeChoice,
        quantity: qty,
      });
    }

    writeStoredList(STORAGE_CART_KEY, currentCart);

    if (itemToAdd._id === product._id) {
      if (cartTimerRef.current) clearTimeout(cartTimerRef.current);
      setCartAdded(true);
      cartTimerRef.current = setTimeout(() => setCartAdded(false), 2200);
    }

    showToast(
      `Added ${qty} × ${itemToAdd.name} (${sizeChoice}) to your cart`,
      true,
    );
  };

  const handleToggleFavorite = (
    targetId = product._id,
    targetName = product.name,
  ) => {
    const exists = favorites.includes(targetId);
    const updated = exists
      ? favorites.filter((itemId) => itemId !== targetId)
      : [...favorites, targetId];
    setFavorites(updated);
    writeStoredList(STORAGE_FAV_KEY, updated);

    showToast(
      exists
        ? `Removed ${targetName} from favorites`
        : `Saved ${targetName} to your favorites`,
    );
  };

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/product-details/${product._id}`
      : `/product-details/${product._id}`;

  const handleCopyShareLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      setCopiedLink(true);
      copyTimerRef.current = setTimeout(() => setCopiedLink(false), 2200);
      showToast("Product link copied to clipboard!");
    } catch {
      showToast("Copy failed — you can copy the link from the box.");
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on Benbrook`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or native share unavailable; fall back to popover
      }
    }
    setShareMenuOpen((prev) => !prev);
  };

  const handleJumpToReviews = () => {
    setActiveTab("reviews");
    tabsSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const newEntry = {
      id: `local-rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      date: "Just now",
      rating: reviewRating,
      title: reviewTitle.trim() || "Verified Customer Review",
      comment: reviewComment.trim(),
      verified: true,
    };
    setCustomReviews((prev) => [newEntry, ...prev]);
    setReviewAuthor("");
    setReviewTitle("");
    setReviewComment("");
    setReviewRating(5);
    setReviewFormOpen(false);
    showToast("Thank you! Your review has been posted.");
  };

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = allReviews.filter(
      (r) => Math.round(r.rating) === star,
    ).length;
    const pct = allReviews.length
      ? Math.round((count / allReviews.length) * 100)
      : 0;
    return { star, count, pct };
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-blue-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-blue-400/30 flex items-center gap-3 animate-fade-in"
        >
          <div className="h-8 w-8 rounded-full bg-blue-500/30 flex items-center justify-center shrink-0">
            <Check size={16} className="text-blue-200" />
          </div>
          <div className="text-sm flex-1">
            <p className="font-medium leading-snug">{toast.message}</p>
            {toast.showCartLink && (
              <Link
                to="/cart"
                className="inline-block mt-1 text-xs text-blue-300 hover:text-white underline font-semibold"
              >
                Go to Cart
              </Link>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white p-1"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-2 text-sm text-gray-500"
          >
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              to="/product"
              className="hover:text-blue-600 transition-colors"
            >
              Products
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold truncate max-w-xs sm:max-w-md">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* LEFT COLUMN: Multi-Image Web Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Image Display */}
              <div className="relative aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 group">
                <img
                  src={activeImage.url}
                  alt={activeImage.alt || product.name}
                  onError={handleImageError}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                  onClick={() => setLightboxOpen(true)}
                />

                {/* Top Right Quick Actions (Favorite + Zoom) */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite()}
                    aria-label={
                      isFavorite ? "Remove from favorites" : "Add to favorites"
                    }
                    className="h-10 w-10 rounded-full bg-white/95 backdrop-blur-md shadow-md flex items-center justify-center text-gray-700 hover:scale-105 transition-all"
                  >
                    <Heart
                      size={20}
                      className={
                        isFavorite
                          ? "fill-rose-500 text-rose-500"
                          : "text-gray-700 hover:text-rose-500"
                      }
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Zoom product image"
                    className="h-10 w-10 rounded-full bg-white/95 backdrop-blur-md shadow-md flex items-center justify-center text-gray-700 hover:text-blue-600 hover:scale-105 transition-all"
                  >
                    <Expand size={18} />
                  </button>
                </div>

                {/* Prev / Next Gallery Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous product image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next product image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Bottom Image Counter & View Label */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full">
                    {activeImage.label || `Angle ${activeImageIndex + 1}`}
                  </span>
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail Collection */}
              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {images.map((img, idx) => {
                  const isActive = idx === activeImageIndex;
                  return (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View ${img.label || `image ${idx + 1}`}`}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                        isActive
                          ? "border-blue-600 ring-2 ring-blue-500/25 scale-[1.02] shadow-md"
                          : "border-gray-200 hover:border-blue-300 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt || `${product.name} view ${idx + 1}`}
                        onError={handleImageError}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Product Information & Purchase Controls */}
            <div className="lg:col-span-6 flex flex-col">
              {/* Brand & Stock Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
                  {product.brand}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                    product.stock > 0
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      product.stock > 0 ? "bg-emerald-500" : "bg-red-500"
                    }`}
                  />
                  {product.stock > 0
                    ? `In Stock (${product.stock} available)`
                    : "Out of Stock"}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-3">
                {product.name}
              </h1>

              {/* Rating & Review Count */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <RatingStars rating={product.rating} size={18} />
                <span className="text-sm font-semibold text-gray-800">
                  {product.rating.toFixed(1)}
                </span>
              </div>

              {/* Price Block */}
              <div className="flex flex-wrap items-baseline gap-3 pb-5 mb-6 border-b border-gray-100">
                <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              {/* Short Summary */}
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                {product.shortDescription}
              </p>
              
              {/* Quantity & Primary Actions */}
              <div className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Quantity Stepper */}
                  <div className="inline-flex items-center justify-between border border-gray-200 rounded-xl bg-gray-50 px-2 py-1.5 sm:w-36">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-700 hover:bg-white hover:shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-base font-bold text-gray-900 px-3">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      aria-label="Increase quantity"
                      className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-700 hover:bg-white hover:shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product, quantity)}
                    disabled={product.stock <= 0}
                    className={`flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-base transition-all shadow-md cursor-pointer ${
                      cartAdded
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    } disabled:bg-gray-300 disabled:cursor-not-allowed`}
                  >
                    {cartAdded ? (
                      <>
                        <Check size={20} />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={20} />
                        Add to Cart · ${(product.price * quantity).toFixed(2)}
                      </>
                    )}
                  </button>
                </div>

                {/* Secondary Action Row: Add to Favorites + Share Link */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite()}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border font-medium text-sm transition-all cursor-pointer ${
                      isFavorite
                        ? "border-rose-300 bg-rose-50 text-rose-600 hover:bg-rose-100"
                        : "border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600"
                    }`}
                  >
                    <Heart
                      size={18}
                      className={
                        isFavorite ? "fill-rose-500 text-rose-500" : ""
                      }
                    />
                    {isFavorite ? "Saved in Favorites" : "Add to Favorites"}
                  </button>

                  {/* Share Link Button & Popover */}
                  <div className="relative" ref={shareContainerRef}>
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600 font-medium text-sm transition-all cursor-pointer"
                    >
                      <Share2 size={18} />
                      Share Product Link
                    </button>

                    {shareMenuOpen && (
                      <div className="absolute right-0 left-0 sm:left-auto sm:w-80 mt-2 z-30 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-gray-900">
                            Share this item
                          </span>
                          <button
                            type="button"
                            onClick={() => setShareMenuOpen(false)}
                            aria-label="Close share menu"
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-1.5">
                          <input
                            type="text"
                            readOnly
                            value={shareUrl}
                            aria-label="Shareable product URL"
                            className="bg-transparent text-xs text-gray-600 flex-1 px-2 outline-none truncate"
                          />
                          <button
                            type="button"
                            onClick={handleCopyShareLink}
                            className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shrink-0"
                          >
                            {copiedLink ? (
                              <>
                                <Check size={13} />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy size={13} />
                                Copy
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              `Check out ${product.name} on Benbrook: ${shareUrl}`,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                          >
                            <MessageCircle size={14} />
                            WhatsApp
                          </a>
                          <a
                            href={`mailto:?subject=${encodeURIComponent(
                              product.name,
                            )}&body=${encodeURIComponent(
                              `Take a look at this product on Benbrook: ${shareUrl}`,
                            )}`}
                            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition-colors"
                          >
                            <Mail size={14} />
                            Email
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Trust & Delivery Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                  <Truck size={20} className="text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-gray-900">
                      Fast Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Free express shipping over $150
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                  <RotateCcw
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold text-gray-900">
                      Easy Returns
                    </p>
                    <p className="text-xs text-gray-500">
                      30-day hassle-free exchange
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                  <ShieldCheck
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold text-gray-900">
                      Buyer Protection
                    </p>
                    <p className="text-xs text-gray-500">
                      100% authentic curated item
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs Section */}
      <section
        ref={tabsSectionRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10"
      >
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tab Headers */}
          <div className="flex flex-wrap border-b border-gray-100 px-4 sm:px-8 pt-4 gap-2 sm:gap-6">
            {[
              { id: "description", label: "Description & Highlights" },
              { id: "specs", label: "Specifications" },
              { id: "shipping", label: "Shipping & Returns" },
              {
                id: "reviews",
                label: `Reviews (${product.reviewCount + customReviews.length})`,
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 px-2 text-sm sm:text-base font-semibold border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Body */}
          <div className="p-6 sm:p-8 lg:p-10">
            {activeTab === "description" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    About this item
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {product.description}
                  </p>
                </div>

                <div className="lg:col-span-5 bg-blue-50/60 border border-blue-100 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles size={18} className="text-blue-600" />
                    Key Highlights
                  </h3>
                  <ul className="space-y-3">
                    {product.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <Check
                          size={16}
                          className="text-blue-600 shrink-0 mt-0.5"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Product Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
                    >
                      <span className="text-sm font-semibold text-gray-500">
                        {spec.label}
                      </span>
                      <span className="text-sm font-bold text-gray-900 text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <Truck size={24} className="text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">
                    Express Dispatch
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Orders placed before 2:00 PM ship the same business day with
                    real-time tracking updates.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <RotateCcw size={24} className="text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">
                    30-Day Returns
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Unworn items with original tags can be returned or exchanged
                    for a different size within 30 days.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <ShieldCheck size={24} className="text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">
                    Verified Quality
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Every Benbrook piece passes a 12-point craftsmanship check
                    prior to leaving our fulfillment center.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Rating Summary */}
                  <div className="lg:col-span-4 bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-5xl font-bold text-gray-900">
                        {product.rating.toFixed(1)}
                      </span>
                      <div>
                        <RatingStars rating={product.rating} size={18} />
                        <p className="text-xs text-gray-500 mt-1">
                          Based on {product.reviewCount + customReviews.length}{" "}
                          customer ratings
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      {ratingBreakdown.map((row) => (
                        <div
                          key={row.star}
                          className="flex items-center gap-2 text-xs"
                        >
                          <span className="w-8 font-semibold text-gray-700">
                            {row.star} ★
                          </span>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-400 rounded-full"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                          <span className="w-8 text-right text-gray-500">
                            {row.count}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setReviewFormOpen((prev) => !prev)}
                      className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {reviewFormOpen ? "Cancel Review" : "Write a Review"}
                    </button>
                  </div>

                  {/* Review List & Optional Form */}
                  <div className="lg:col-span-8 space-y-5">
                    {reviewFormOpen && (
                      <form
                        onSubmit={handleReviewSubmit}
                        className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-4"
                      >
                        <h3 className="text-base font-bold text-gray-900">
                          Share your experience
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Your name"
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            className="px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-blue-500"
                          />
                          <select
                            value={reviewRating}
                            onChange={(e) =>
                              setReviewRating(Number(e.target.value))
                            }
                            aria-label="Select star rating"
                            className="px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-blue-500"
                          >
                            <option value={5}>5 Stars — Excellent</option>
                            <option value={4}>4 Stars — Very Good</option>
                            <option value={3}>3 Stars — Good</option>
                            <option value={2}>2 Stars — Fair</option>
                            <option value={1}>1 Star — Poor</option>
                          </select>
                        </div>
                        <input
                          type="text"
                          placeholder="Review headline (optional)"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-blue-500"
                        />
                        <textarea
                          required
                          rows={3}
                          placeholder="What did you like about the fit, quality, or styling?"
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-blue-500"
                        />
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Submit Review
                        </button>
                      </form>
                    )}

                    {allReviews.map((review) => (
                      <div
                        key={review.id}
                        className="p-5 rounded-2xl border border-gray-100 bg-white shadow-xs space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold text-gray-900 text-sm">
                              {review.author}
                            </span>
                            {review.verified && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                                <Check size={11} />
                                Verified Buyer
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-gray-400">
                            {review.date}
                          </span>
                        </div>
                        <RatingStars rating={review.rating} size={15} />
                        <h4 className="font-bold text-gray-900 text-base">
                          {review.title}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related / Recommended Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold mb-2">
              Curated For You
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Complete the Look
            </h2>
          </div>
          <Link
            to="/product"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
          >
            <ShoppingBag size={16} />
            Browse All Products
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => {
            const relFav = favorites.includes(item._id);
            return (
              <div
                key={item._id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className="relative h-60 w-full bg-gray-50 overflow-hidden">
                  <img
                    src={item.images?.[0]?.url || fallbackImage}
                    alt={item.name}
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite(item._id, item.name)}
                    aria-label={`Favorite ${item.name}`}
                    className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md p-2 rounded-full shadow-sm hover:scale-105 transition"
                  >
                    <Heart
                      size={18}
                      className={
                        relFav ? "fill-rose-500 text-rose-500" : "text-gray-700"
                      }
                    />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-blue-600 mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-1.5 line-clamp-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-base font-bold text-gray-900">
                      ${item.price.toFixed(2)}
                    </span>
                    {item.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        ${item.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 mt-auto pt-2">
                    <NavLink
                      to={`/product-details/${item._id}`}
                      className="flex-1 border border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white font-medium py-2 rounded-xl transition-colors duration-200 text-center text-sm shadow-xs"
                    >
                      View Details
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item, 1)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-xl transition-colors duration-200 text-center text-sm shadow-xs cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox Image Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/95 text-gray-800 hover:bg-gray-100 flex items-center justify-center shadow-md"
            >
              <X size={20} />
            </button>

            <div className="relative h-[65vh] bg-gray-100">
              <img
                src={activeImage.url}
                alt={activeImage.alt || product.name}
                onError={handleImageError}
                className="w-full h-full object-contain"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between gap-4 overflow-x-auto">
              <span className="text-sm font-semibold text-gray-700 shrink-0">
                {activeImage.label} ({activeImageIndex + 1}/{images.length})
              </span>
              <div className="flex items-center gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-12 w-12 rounded-lg overflow-hidden border-2 shrink-0 ${
                      idx === activeImageIndex
                        ? "border-blue-600"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">
                Benbrook Size Guide
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600">
              Standard international measurements. If you prefer a relaxed layer
              fit, consider sizing up.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 px-4">Chest (in)</th>
                    <th className="py-2.5 px-4">Waist (in)</th>
                    <th className="py-2.5 pl-4">EU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-800">
                  <tr>
                    <td className="py-2.5 pr-4 font-bold">XS</td>
                    <td className="py-2.5 px-4">34–36</td>
                    <td className="py-2.5 px-4">28–29</td>
                    <td className="py-2.5 pl-4">44</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-bold">S</td>
                    <td className="py-2.5 px-4">36–38</td>
                    <td className="py-2.5 px-4">30–31</td>
                    <td className="py-2.5 pl-4">46</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-bold">M</td>
                    <td className="py-2.5 px-4">38–40</td>
                    <td className="py-2.5 px-4">32–33</td>
                    <td className="py-2.5 pl-4">48</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-bold">L</td>
                    <td className="py-2.5 px-4">40–42</td>
                    <td className="py-2.5 px-4">34–36</td>
                    <td className="py-2.5 pl-4">50</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-bold">XL</td>
                    <td className="py-2.5 px-4">42–45</td>
                    <td className="py-2.5 px-4">37–39</td>
                    <td className="py-2.5 pl-4">52</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = getDummyProductById(id);

  return <ProductDetailsContent key={product._id} product={product} />;
};

export default ProductDetails;
