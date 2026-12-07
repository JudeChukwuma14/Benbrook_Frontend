import { useEffect, useState } from "react";
import { Hero } from "../components/Hero";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { getAllProduct } from "../api/productApi";
import ProductSkeleton from "../components/ProductSkeleton";

const features = [
  {
    icon: Sparkles,
    title: "Curated Collection",
    description: "Hand-picked items from verified sellers",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "Protected payments and buyer guarantee",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping on orders over ₦50,000",
  },
];
const Home = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProduct = async () => {
    try {
      const response = await getAllProduct();
      console.log(response)
      setProduct(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setError(error.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      <section>
        <Hero />
      </section>

      {/* features */}
      <section className=" py-20">
        <div className=" container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className=" text-center shadow-2xl rounded-lg p-8"
              >
                <item.icon className=" h-12 w-12 text-blue-600/50 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 ">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              Featured
            </span>
            <h2 className="text-4xl font-playfair font-bold mb-4">
              Trending This Week
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the most loved items from our community of sellers
            </p>
          </div>

          <div>
            {loading ? (
              <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {
                  Array.from({length: 12}).map((_, index)=>(
                    <ProductSkeleton key={index}/>
                  ))
                }
              </div>
            ):error ? (
              <p className=" text-center text-red-600 ">{error}</p>
            ): product.length === 0 ?(
              <p className=" text-center text-gray-500">
                No Products Available
              </p>
            ):(
               <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {
                product.slice(0,12).map((item)=>(
                  <ProductCard key={item._id} props={item}/>
                ))
               }
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
