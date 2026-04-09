import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useContext, useEffect, useState } from 'react';
import { CartContext } from '@/Context/CartContext';
import { WishlistContext } from '@/Context/WishListcontext';
import toast from 'react-hot-toast';
import { AuthContext } from '@/Context/AuthContext';
import StarRating from '../Rate/StarRating';




const ProductDetails = () => {
    const { id } = useParams()
    const [loadingId, setLoadingId] = useState(null)
    const [canRate, setCanRate] = useState(false);
    const { token } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
    const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

    useEffect(() => {
        if (!id || !token) return;

        axios.get(`http://127.0.0.1:8000/api/can-rate/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => setCanRate(res.data.canRate))
            .catch(() => setCanRate(false));

    }, [id, token]);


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


    async function getProduct(id) {
        return axios.get(`http://localhost:8000/api/product/${id}`)
    }


    const { data, refetch } = useQuery({
        queryKey: ["getProduct", id],
        queryFn: () => getProduct(id),
        enabled: !!id,
        staleTime: 0,
    })

    const product = data?.data;

    console.log("canRate:", canRate);

    return (
        <section className='md:w-[80%] mx-auto mt-20 mb-5'>
            <div className='flex flex-wrap items-center justify-center md:justify-start border-b-2 pb-5'>
                <div className='w-full md:w-1/3 p-4 mt-4'>
                    <img src={product?.product_image} className="w-full h-100 object-contain" alt={product?.name} />
                </div>
                <div className="md:w-2/3 p-4 mt-4 text-center md:text-left">
                    <h1 className="font-bold mb-5">{product?.name}</h1>
                    <h3 className="my-3">{product?.category?.name}</h3>
                    <p className="my-3">{product?.description}</p>
                    <div className="flex flex-wrap flex-col md:flex-row justify-between items-center mt-4">
                        <span>{product?.price} EGP</span>
                        <div className='flex items-center justify-center gap-1'>
                            <StarRating
                                productId={id}
                                token={token}
                                onRated={refetch}
                                defaultValue={product?.user_rating ?? product?.rating_summary?.average ?? 0}
                                readOnly={!canRate && product?.user_rating} />
                            <span>({product?.rating_summary?.count || 0})</span>
                        </div>
                    </div>

                    {product?.quantity > 0 ? (
                        <span className="text-green-500">In Stock</span>
                    ) : (
                        <span className="text-red-500">Out of Stock</span>
                    )}

                    <div className="flex flex-wrap justify-between items-center mt-4">
                        <button type='submit' className="w-[80%] rounded-[7px] bg-[#EC4899] text-white font-bold py-2 button-hover"
                            onClick={() => handleAddToCart(product)}
                            disabled={loadingId === product?.id}
                        >
                            {loadingId === product?.id ? <i className='fa-solid fa-spinner fa-spin text-white'></i> : "Add to Cart"}
                        </button>
                        <i
                            className={`fas fa-heart cursor-pointer transition-transform hover:scale-110 text-xl p-2 rounded-full ${isInWishlist(product?.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
                            onClick={() => toggleWishlist(product?.id)}
                            title="Add to Wishlist"
                        ></i>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default ProductDetails
