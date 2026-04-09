import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import axios from "axios";
import { ThreeCircles } from "react-loader-spinner";
import { useContext } from "react";
import { CartContext } from "@/Context/CartContext";
import { FaSpinner, FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import { WishlistContext } from "@/Context/WishListcontext";


function Products() {
    const { id: categoryId } = useParams();
    const [loadingId, setLoadingId] = useState(null)
    const [page, setPage] = useState(1);
    const { addToCart } = useContext(CartContext)
    const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

    const navigate = useNavigate();

    const renderStars = (average) => {
        return [...Array(5)].map((_, i) => (
            <FaStar
                key={i}
                size={15}
                color={i < Math.round(average || 0) ? "#facc15" : "#d1d5db"}
            />
        ))
    }



    async function getProducts() {
        const { data } = await axios.get(
            `http://localhost:8000/api/products/category/${categoryId}?page=${page}`
        )
        return data
    }

    const { data = {}, isLoading } = useQuery({
        queryKey: ["Products", categoryId, page],
        queryFn: getProducts,
        refetchInterval: 30000,
    });


    const productList = data?.products?.data ?? [];
    const [searchTerm, setSearchTerm] = useState('');
    const filteredProducts = useMemo(() => {
        if (!searchTerm.trim()) return productList;

        return productList.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [productList, searchTerm]);


    async function handleAddToCart(product) {
        setLoadingId(product.id)

        await new Promise(resolve => setTimeout(resolve, 1000))

        const response = await addToCart(product)

        if (response?.status === "success") {
            toast.success(response?.message)
            console.log(response.message);

            navigate("/cart")
        } else {
            toast.error(response?.message)
        }

        setLoadingId(null)
    }


    if (isLoading) return <div className="h-screen flex justify-center items-center bg-white">
        <ThreeCircles
            visible={true}
            height="100"
            width="100"
            color="#EC4899"
        />
    </div>;

    return (
        <section className="my-20">
            {data.category_name && (
                <h1 className='text-center text-[#EC4899] text-3xl md:text-6xl font-extrabold'>
                    {data.category_name}
                </h1>
            )}

            {/* Search Bar */}
            <div className="max-w-md mx-auto m-8">
                <div className="relative">
                    <input
                        type="text"
                        placeholder={`Search ${productList.length} products...`}
                        className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#EC4899] focus:outline-none focus:ring-2 focus:ring-[#EC4899]/20 transition-all text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} stroke="currentColor" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} stroke="currentColor" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
                {searchTerm && (
                    <p className="text-sm text-gray-500 mt-2 text-center">
                        Showing {filteredProducts.length} of {productList.length} products
                    </p>
                )}
            </div>

            <div className="flex flex-row flex-wrap justify-center pt-8 items-center">
                {filteredProducts.map((product, index) => (
                    <div
                        className='w-1/2 md:w-1/3 lg:w-1/4 p-2'
                        key={product.id}
                    >
                        <div
                            className="animate__animated animate__fadeInUp"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="text-white font-bold bg-[#EC4899] p-3 rounded-2xl">
                                <Link to={`/productDetail/${product.id}`}>
                                    <img
                                        src={product.image}
                                        className="w-full h-48 object-contain"
                                        alt={product.name}
                                    />
                                    <h3 className="mt-3 text-center">
                                        {product.name.split(" ").slice(0, 2).join(" ")}
                                    </h3>

                                    <h6 className='text-center mt-2'>Price: {product.price} EGP</h6>

                                    <div className='flex justify-center items-center mt-2 gap-1'>
                                        {renderStars(product.rating_avg)}
                                        <span className="ms-1">
                                            ({product.rating_count || 0})
                                        </span>
                                    </div>
                                </Link>

                                <div className="flex justify-center items-center mt-5">
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={loadingId === product.id}
                                        className="w-[80%] bg-white text-[#EC4899] font-bold py-2 rounded flex items-center justify-center gap-2"
                                    >
                                        {loadingId === product.id ? (
                                            <>
                                                <FaSpinner size={18} className="animate-spin" />
                                                Adding...
                                            </>
                                        ) : (
                                            "Add To Cart"
                                        )}
                                    </button>
                                    <i
                                        className={`fas fa-heart cursor-pointer transition-transform hover:scale-110 text-xl p-2 rounded-full ${isInWishlist(product?.id) ? 'text-red-700' : 'text-white hover:text-red-600'}`}
                                        onClick={() => toggleWishlist(product?.id)}
                                        title="Add to Wishlist"
                                    ></i>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-4 mt-10">
                <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span className="font-bold">
                    Page {data?.current_page || page} of {data?.last_page || 1}
                </span>

                <button
                    onClick={() =>
                        setPage((p) => Math.min(p + 1, data?.last_page || p))
                    }
                    disabled={page === data?.last_page}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </section>
    )

}

export default Products;
