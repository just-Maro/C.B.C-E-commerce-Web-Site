import React, { useContext, useState } from "react";
import { WishlistContext } from "../../Context/WishListcontext";
import { FaStar } from "react-icons/fa";
import { CartContext } from "@/Context/CartContext";
import toast from "react-hot-toast";

const WishList = () => {
    const { wishlist, loading, error, removeFromWishlist } = useContext(WishlistContext);
    const [loadingId, setLoadingId] = useState(null)
    const { addToCart } = useContext(CartContext);

    async function handleAddToCart(product) {
        setLoadingId(product.id);

        try {
            const response = await addToCart(product);

            if (response?.status === "success") {
                toast.success(response.message);
            } else {
                toast.error(response?.message || "Something went wrong");
            }
        } finally {
            setTimeout(() => {
                setLoadingId(null);
            }, 300);
        }
    }


    const renderStars = (average) => {
        return [...Array(5)].map((_, i) => (
            <FaStar
                key={i}
                size={15}
                color={i < Math.round(average || 0) ? "gold" : "gray"}
            />
        ));
    };

    if (loading) {
        return (
            <div className="wishlist mt-18 p-5 md:w-[80%] mx-auto">
                <h1 className="text-3xl font-bold text-center ms-5 md:text-start mb-3">Wishlist</h1>
                <div className="flex flex-col items-center justify-center py-32">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-[#EC4899] mb-8"></div>
                    <h2 className="text-2xl font-bold text-gray-600">Loading your wishlist...</h2>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="wishlist mt-18 p-5 md:w-[80%] mx-auto">
                <p className="text-center mt-5 text-red-500">{error}</p>
            </div>
        );
    }

    if (wishlist.length === 0) {
        return (
            <div className="wishlist mt-18 p-5 md:w-[80%] mx-auto">
                <h1 className="text-3xl font-bold text-center ms-5 md:text-start mb-3">Wishlist</h1>
                <p className="text-center mt-5">Your wishlist is empty! Start adding your favorite products.</p>
            </div>
        );
    }

    return (
        <div className="wishlist mt-18 p-5 md:w-[80%] mx-auto">
            <h2 className="text-2xl font-bold mb-5">My Wishlist ({wishlist.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlist.map((product) => (
                    <div key={product.id} className="bg-white p-6 rounded-lg flex flex-wrap flex-col items-center shadow-md hover:shadow-xl transition-shadow duration-300 border">
                        <div className="relative">
                            <img
                                src={
                                    product?.product_image
                                        ? product.product_image 
                                        : `http://localhost:8000/storage/${product.image}`
                                }
                                alt={product.name}
                                className="w-full h-48 object-cover rounded-lg bg-gray-200"
                            />
                        </div>
                        <div className="mt-4 text-center">
                            <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                            <p className="text-sm mb-1">{product.description}</p>
                            <p className="text-sm mb-1">${product.price}</p>
                            <div className='flex items-center justify-center mb-1 gap-1'>
                                {renderStars(product?.rating_summary?.average || 0)}
                                <span>({product?.rating_summary?.count || 0})</span>
                            </div>
                        </div>
                        <button type='submit' className="w-[90%] mb-4 rounded-[7px] bg-[#EC4899] text-white font-bold py-1"
                            onClick={() => handleAddToCart(product)}
                            disabled={loadingId === product?.id}
                        >
                            {loadingId === product?.id ? <i className='fa-solid fa-spinner fa-spin text-white'></i> : "Add to Cart"}
                        </button>
                        <button
                            onClick={() => removeFromWishlist(product.id)}
                            className="mt-4 w-full py-1 bg-red-700 hover:bg-red-600 active:bg-red-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WishList;
