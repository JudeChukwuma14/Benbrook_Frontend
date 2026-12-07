import SliderModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import bg1 from "../assets/images/bg1.jpg"
import bg2 from "../assets/images/bg2.jpg"
import bg3 from "../assets/images/bg3.jpg"
import bg4 from "../assets/images/bg4.mp4"
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Slider = SliderModule?.default ?? SliderModule;


export const Hero = () => {
    const imageList =
        [
            {
                "id": 1,
                "title": "Discover Your Unique Style",
                "description": "Explore our latest fashion collections, designed to bring confidence, elegance and personality to every outfit.",
                "mediaType": "image",
                "media": bg1,
                "buttonText": "Shop Now",
            },
            {
                "id": 2,
                "title": "Elegance in Every Detail",
                "description": "Make every moment special with timeless pieces, premium fabrics and carefully crafted designs.",
                "mediaType": "video",
                "media": bg4,
                "buttonText": "Shop Now",
            },
            {
                "id": 3,
                "title": "Redefine Your Everyday Look",
                "description": "From casual essentials to statement outfits, find everything you need to express your personal style.",
                "mediaType": "image",
                "media": bg2,
                "buttonText": "Shop Now",
            },
            {
                "id": 4,
                "title": "Fashion That Moves With You",
                "description": "Experience fashion beyond expectations. Discover our latest collection and let your style tell your story.",
                "mediaType": "image",
                "media": bg3,
                "buttonText": "Shop Now",
            }
        ]


    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnHover: false,
        arrows: false,
        dotsClass: 'custom-dots'

    };

    return (
        <div className='w-full overflow-hidden'>
            <style>{`
        .custom-dots {
          position: absolute;
          bottom: 20px;
          z-index: 20;
          display: flex !important;
          justify-content: center;
          list-style: none;
          padding: 0;
          margin: 0;
          width: 100%;
        }
        .custom-dots li {
          margin: 0 4px;
        }
        .custom-dots li button {
          font-size: 0;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }
        .custom-dots li.slick-active button {
          width: 24px;
          border-radius: 12px;
          background: #3b82f6;
        }
      `}</style>

            <div className="w-full h-[60vh] sm:h-[80vh] lg:h-[90vh] relative">
                <Slider {...settings}>
                    {imageList.map((item) => (
                        <div
                            key={item.id}
                            className="relative w-full h-[60vh] sm:h-[80vh] lg:h-[90vh] overflow-hidden outline-none"
                        >
                            {item.mediaType === "image" ? (
                                <div
                                    className="absolute inset-0 bg-center bg-cover"
                                    style={{ backgroundImage: `url(${item.media})` }}
                                />
                            ) : (
                                <video
                                    className="absolute inset-0 object-cover w-full h-full"
                                    src={item.media}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            )}

                            {/* Overlay with gradient */}
                            <div className="absolute inset-0 bg-linear-to-r from-blue-950/85 via-blue-800/60 to-transparent" />

                            {/* Content */}
                            <div className="relative z-10 h-full flex flex-col items-start justify-center px-4 sm:px-8 md:px-16 lg:px-24 max-w-4xl">
                                <span className="inline-flex items-center px-3 py-1 bg-blue-500/35 text-white border border-blue-300/30 rounded-full text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm">
                                    <Sparkles className="w-3 h-3 mr-1" />
                                    BENBROOK
                                </span>

                                <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 leading-tight">
                                    {item.title}
                                </h2>

                                <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl mb-6 max-w-xl">
                                    {item.description}
                                </p>

                                <Link
                                    to="/product"
                                    className="inline-flex items-center px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105 shadow-lg group"
                                >
                                    {item.buttonText}
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    )
}
