import { useContext } from "react"
import { CartContext } from './../../Context/CartContext';
import { AuthContext } from './../../Context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';


const Cart = () => {

    const { products, totalPrice, updateCount, removeItem, clearCart } = useContext(CartContext)
    const { token } = useContext(AuthContext)
    const navigate = useNavigate();

    if (products.length === 0) {
        return (
            <div className="p-5 mx-auto md:w-[80%] my-25 bg-slate-100 rounded-2xl">
                <div className="flex flex-wrap justify-between items-center">
                    <h1 className="font-bold text-3xl">Cart Shop </h1>
                    <div className="text-center w-full py-20">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                        <p className="text-xl text-gray-600 mb-8">Add perfumes to your cart</p>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-[#EC4899] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-pink-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-5 mx-auto md:w-[80%] my-25 bg-slate-100 rounded-2xl">
            <div className="flex flex-wrap justify-between items-center">
                <div>
                    <h1 className="font-bold text-3xl">Cart Shop</h1>
                    <h3 className="mt-6">Total Price: {totalPrice?.toLocaleString()} EGP</h3>
                </div>

                <Link to="/checkout" className=" rounded-[7px] bg-[#EC4899] text-white font-bold py-2 px-3 mt-5 ">Check Out</Link>
            </div>

            <div className="mt-3">
                {products?.map((item, idx) => {

                    const isDB = item.product !== undefined;

                    const name = isDB ? item.product.name : item.name;
                    const image = isDB
                        ? `http://localhost:8000/storage/${item.product?.image || 'placeholder.jpg'}`
                        : item.image
                            ? (item.image.startsWith("http") ? item.image : `http://localhost:8000/storage/${item.image}`)
                            : '/placeholder-product.jpg';
                    const price = isDB ? item.product.price : item.unitPrice;
                    const quantity = item.quantity;

                    const id = isDB ? item.id : item.product_id;

                    // ✅ FIXED: Stock info - works for BOTH guest & DB modes
                    const availableStock = isDB ? item.product.quantity : (item.stock ?? 'N/A');
                    const isLowStock = availableStock != null && !isNaN(availableStock) && availableStock < quantity;
                    const isOutOfStock = availableStock === 0;

                    return (
                        <div key={idx} className="flex flex-wrap flex-col md:flex-row justify-center items-center pb-3 border-b border-gray-800 border-dotted">

                            <div className="w-2/6 p-4">
                                <img src={image} className="w-full " alt={name} />
                            </div>

                            <div className="w-1/2 text-center md:text-left p-4">
                                <h2 className="text-3xl">{name}</h2>

                                {/* ✅ NEW: Stock Warning */}
                                {isDB && (isLowStock || isOutOfStock) && (
                                    <div className={`mt-2 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${isOutOfStock
                                        ? 'bg-red-100 text-red-800 border-2 border-red-300'
                                        : 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'
                                        }`}>
                                        {isDB && (isOutOfStock ? '⚠️ Out of Stock' : '⚠️ Low Stock')}
                                        <span className="text-xs">({availableStock} available)</span>
                                    </div>
                                )}

                                <h3 className="text-xl mt-2">{price} EGP</h3>

                                <button
                                    onClick={() => removeItem(id)}
                                    className="rounded-[7px] bg-red-500 text-white font-bold py-2 px-3 mt-2"
                                >
                                    Remove
                                </button>
                            </div>

                            <div className="w-full sm:w-1/6 flex flex-col sm:flex-row mb-3 md:mb-0 justify-center sm:justify-between items-center space-y-2 sm:space-y-0 sm:space-x-2">


                                {/* ✅ Stock indicator - USER MODE ONLY */}
                                {token && (
                                    <div className="text-center text-sm bg-gray-100 px-2 py-1 rounded-lg">
                                        Stock: {availableStock}
                                    </div>
                                )}

                                <div className="flex items-center space-x-1">
                                    <button
                                        onClick={() => updateCount(id, quantity + 1)}
                                        disabled={token && (isOutOfStock || (availableStock != null && !isNaN(availableStock) && quantity >= availableStock))}
                                        className={`rounded-[7px] text-white text-xl font-bold py-1 px-2 lg:py-2 lg:px-6 transition-all ${token && (isOutOfStock || quantity >= availableStock)
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-[#EC4899] hover:bg-pink-600'
                                            }`}
                                    >
                                        +
                                    </button>

                                    <h3 className={`font-bold ${quantity > availableStock ? 'text-red-600' : ''}`}>
                                        {quantity}
                                    </h3>

                                    <button
                                        onClick={() => {
                                            if (quantity > 1) updateCount(id, quantity - 1)
                                        }}
                                        className="rounded-[7px] bg-[#EC4899] text-white text-xl font-bold py-1 px-2 lg:py-2 lg:px-6 hover:bg-pink-600 transition-all"
                                    >
                                        -
                                    </button>
                                </div>

                            </div>

                        </div>
                    );
                })}
                <div className="flex justify-center">
                    <button
                        onClick={async () => {
                            await clearCart();
                            navigate("/home");
                        }}
                        className="rounded-[7px] bg-[#EC4899] font-bold py-2 px-3 mt-5 text-white"
                    >
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    )

}

export default Cart
