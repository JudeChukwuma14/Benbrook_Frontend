import { Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

const ProductCard = ({ props }) => {
  return (
    <div className=" bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl  transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className=" relative h-64 w-full bg-gray-50 overflow-hidden">
        <img
          src={props.images[0]}
          alt={props.name}
          className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-3xl px-3.5 py-1.5 rounded-full">
          <Heart size={20} />
        </div>
      </div>
      <div className=" p-6 flex flex-col">
        <h3 className=" text-xl font-bold text-gray-900 mb-2">
          {props.name.length > 25
            ? props.name.substring(0, 25) + "...."
            : props.name}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">${props.price}</p>

        <div className=" flex items-center gap-3 mt-auto pt-2">
          <NavLink
            to={`/product-details/${props._id}`}
            className="flex-1 border border-blue-500 text-blue-500 hover:bg-blue-400 hover:text-white font-medium py-2.5 rounded-xl transition-colors duration-200 text-center text-sm shadow-sm"
          >
            View Details
          </NavLink>

          <NavLink
            to={""}
            className="flex-1 border border-blue-500 text-blue-500 hover:bg-blue-400 hover:text-white font-medium py-2.5 rounded-xl transition-colors duration-200 text-center text-sm shadow-sm"
          >
            Add to Cart
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
