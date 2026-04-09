import Slider from "react-slick";
import { useEffect, useState } from "react";
import axios from "axios";
import { ThreeCircles } from "react-loader-spinner";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function BestSellers() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const renderStars = (average) => {
        return [...Array(5)].map((_, i) => (
            <FaStar
                key={i}
                size={12}
                color={i < Math.round(average || 0) ? "#facc15" : "#d1d5db"}
            />
        ))
    }

    const truncateText = (text, maxLength = 80) => {
        if (!text) return '';

        const cleanText = text.trim();

        if (cleanText.length <= maxLength) return cleanText;

        return cleanText.slice(0, maxLength).trim() + '...';
    };

    useEffect(() => {
        axios.get("http://localhost:8000/api/products/best-sellers")
            .then((res) => {
                setProducts(res.data);
                setIsLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setIsLoading(false);
            });
    }, []);

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    };

    if (isLoading) {
        return (
            <div className="w-full py-12 px-4 flex justify-center items-center">
                <ThreeCircles
                    visible={true}
                    height="64"
                    width="64"
                    color="#EC4899"
                />
            </div>
        );
    }

    return (
        <section className="w-full max-w-7xl mx-auto my-12 sm:my-20 px-4 sm:px-8 lg:px-12 py-12 sm:py-16 rounded-3xl 
        bg-linear-to-br from-pink-50/80 via-white/70 to-rose-50/80 backdrop-blur-xl 
        border border-pink-200/50 shadow-2xl">

            {/* HEADER */}
            <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    <span className="bg-linear-to-r from-[#EC4899] via-rose-400 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl">
                        🔥 Best Sellers
                    </span>
                </h2>
                <p className="text-gray-600 mt-4 text-lg max-w-lg mx-auto">
                    Our most popular perfumes
                </p>
            </div>

            {/* SLIDER */}
            <Slider {...settings}>
                {products.map((product) => (
                    <Link
                        to={`/productdetail/${product.id}`}
                        key={product.id}
                        className="px-2 block"
                    >
                        <div className="group bg-white/90 mb-3 backdrop-blur-xl rounded-3xl shadow-2xl hover:shadow-3xl border border-white/80
                        hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col h-115 overflow-hidden">

                            {/* IMAGE */}
                            <div className="relative overflow-hidden flex-1 rounded-t-3xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-3 left-3">
                                    <div className="bg-linear-to-r from-[#EC4899] to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                                        TOP SELLER
                                    </div>
                                </div>
                            </div>

                            {/* CONTENT */}
                            <div className="p-6 flex flex-col gap-2 flex-1">
                                <h3 className="font-bold text-gray-900 text-lg leading-tight line-clamp-2">
                                    {truncateText(product.name)}
                                </h3>

                                <span className="text-sm text-black">
                                    {product.category.name}
                                </span>

                                <p className="text-black text-sm line-clamp-2">
                                    {truncateText(product.description)}
                                </p>

                                <div className="flex items-baseline mt-auto mb-2">
                                    <span className="text-2xl font-black text-[#EC4899]">
                                        {product.price}
                                    </span>
                                    <span className="text-gray-600 ml-1 ">EG</span>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            {renderStars(product.rating_avg)}
                                        </div>
                                        <span className="text-sm text-gray-500">
                                            ({product.rating_count || 0})
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </Slider>
        </section>
    );
}
