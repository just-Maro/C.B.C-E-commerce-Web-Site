import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../../Context/CartContext';
import { AuthContext } from '../../Context/AuthContext';
import { cn } from '../../lib/utils';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { products, totalPrice: subtotal, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);

  // Form state
  const [formData, setFormData] = useState({
    address: '',
    phone: '',
    city: '',
    paymentMethod: 'cash',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [shipping, setShipping] = useState(0);

  const TAX = 0;
  const grandTotal = subtotal + shipping + TAX;

  const validateForm = () => {
    const newErrors = {};
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (products.length === 0) newErrors.cart = 'Cart is empty';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateShipping = (city) => {
    switch (city) {
      // Zone 1 (cheap)
      case 'Cairo':
      case 'Giza':
      case 'Qalyubia':
        return 75;

      // Zone 2 (Delta + Canal)
      case 'Alexandria':
      case 'Beheira':
      case 'Kafr El Sheikh':
      case 'Gharbia':
      case 'Dakahlia':
      case 'Sharqia':
      case 'Monufia':
      case 'Ismailia':
      case 'Suez':
      case 'Port Said':
      case 'Damietta':
        return 100;

      // Zone 3 (Upper Egypt)
      case 'Fayoum':
      case 'Beni Suef':
      case 'Minya':
      case 'Assiut':
      case 'Sohag':
      case 'Qena':
      case 'Luxor':
      case 'Aswan':
        return 120;

      // Zone 4 (remote)
      case 'Red Sea':
      case 'New Valley':
      case 'Matrouh':
      case 'North Sinai':
      case 'South Sinai':
        return 150;

      default:
        return 150;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'city') {
      setShipping(calculateShipping(value));
    }
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!validateForm()) return;

    // Frontend stock validation
    const stockErrors = [];
    for (const item of products) {
      const availableStock = item.product?.quantity || 0;
      const cartQuantity = item.quantity || 0;
      const productName = item.product?.name || item.name || 'Item';

      if (availableStock < cartQuantity) {
        stockErrors.push(`${productName}: Only ${availableStock} available (need ${cartQuantity})`);
      }
    }

    if (stockErrors.length > 0) {
      toast.error(`Insufficient stock:\n${stockErrors.join('\n')}`);
      return;
    }

    setLoading(true);
    try {
      // Prepare cart items from context
      const items = products.map(({ product, product_id, quantity }) => ({
        product_id: product?.id || product_id,
        quantity,
      }));

      await axios.post('http://localhost:8000/api/orders/checkout', {
        address: formData.address,
        phone: formData.phone,
        city: formData.city,
        payment_method: formData.paymentMethod,
        items
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('Order placed successfully! 🎉');
      setFormData({
        address: '',
        phone: '',
        city: '',
        paymentMethod: 'cash',
      });
      await clearCart();
      navigate('/allorders');
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Something went wrong';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (products.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="w-24 h-24 mx-auto mb-8 bg-pink-100 rounded-2xl flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1 4h12l-1-4M3 3h18M4 21h16a1 1 0 001-1V7a1 1 0 00-1-1H4a1 1 0 00-1 1v13a1 1 0 001 1z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-xl text-gray-600 mb-8">Add items to cart to checkout</p>
          <button
            onClick={() => navigate('/')}
            className="bg-[#EC4899] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-pink-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100 pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black bg-linear-to-r from-[#EC4899] to-pink-600 bg-clip-text text-transparent mb-4">
            Checkout
          </h1>
          <div className="w-24 h-1 bg-linear-to-r from-[#EC4899] to-pink-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Cart Summary */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 lg:p-10 sticky top-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="w-2 h-2 bg-[#EC4899] rounded-full mr-3" />
              Order Summary
            </h3>

            <div className="space-y-4 mb-8 max-h-96 overflow-y-auto">
              {products.map((item, idx) => {
                const name = item.product?.name || item.name;
                const image = item.product?.image ? `http://localhost:8000/storage/${item.product.image}`
                  : item.image?.startsWith('http') ? item.image
                    : item.image ? `http://localhost:8000/storage/${item.image}` : '/placeholder-product.jpg';
                const price = item.product?.price || item.unitPrice || 0;
                const itemTotal = price * item.quantity;

                return (
                  <div key={idx} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                    <img src={image} alt={name} className="w-16 h-16 object-cover rounded-xl shadow-md" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">{name}</p>
                      <p className="text-sm text-gray-600">{item.quantity} × EGP {price}</p>
                    </div>
                    <p className="font-bold text-lg text-[#EC4899]">EGP {itemTotal.toFixed(2)}</p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 border-t pt-6">
              <div className="flex justify-between text-lg">
                <span>Subtotal:</span>
                <span>EGP {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-[#EC4899]">
                <span>Shipping:</span>
                <span>EGP {shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Tax:</span>
                <span>EGP {TAX}</span>
              </div>
              <div className="h-px bg-linear-to-r from-transparent via-[#EC4899] to-transparent my-2" />
              <div className="flex justify-between text-2xl font-black text-[#EC4899]">
                <span>Total:</span>
                <span>EGP {grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="w-2 h-2 bg-[#EC4899] rounded-full mr-3" />
              Shipping & Payment
            </h3>

            <form onSubmit={handleCheckout} className="space-y-6">

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={cn(
                    "w-full px-5 py-4 border-2 rounded-2xl text-lg font-medium shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#EC4899]/20 focus:border-[#EC4899]",
                    errors.phone ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-gray-300"
                  )}
                  placeholder="01xxxxxxxxx"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={cn(
                    "w-full px-5 py-4 border-2 rounded-2xl text-lg font-medium shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#EC4899]/20 focus:border-[#EC4899]",
                    errors.city ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <option value="">Select City</option>
                  <option value="Cairo">Cairo</option>
                  <option value="Giza">Giza</option>
                  <option value="Alexandria">Alexandria</option>
                  <option value="Fayoum">Fayoum</option>
                  <option value="Assiut">Assiut</option>
                  <option value="Sohag">Sohag</option>
                  <option value="Qena">Qena</option>
                  <option value="Luxor">Luxor</option>
                  <option value="Aswan">Aswan</option>
                  <option value="Red Sea">Red Sea</option>
                  <option value="New Valley">New Valley</option>
                  <option value="Matrouh">Matrouh</option>
                  <option value="North Sinai">North Sinai</option>
                  <option value="South Sinai">South Sinai</option>
                  <option value="Beheira">Beheira</option>
                  <option value="Kafr El Sheikh">Kafr El Sheikh</option>
                  <option value="Gharbia">Gharbia</option>
                  <option value="Dakahlia">Dakahlia</option>
                  <option value="Sharqia">Sharqia</option>
                  <option value="Monufia">Monufia</option>
                  <option value="Ismailia">Ismailia</option>
                  <option value="Suez">Suez</option>
                  <option value="Port Said">Port Said</option>
                  <option value="Damietta">Damietta</option>
                  <option value="Qalyubia">Qalyubia</option>
                  <option value="Minya">Minya</option>
                  <option value="Beni Suef">Beni Suef</option>
                  <option value="Other">Other</option>
                </select>
                {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={cn(
                    "w-full px-5 py-4 border-2 rounded-2xl text-lg font-medium shadow-sm transition-all duration-300 resize-vertical focus:outline-none focus:ring-4 focus:ring-[#EC4899]/20 focus:border-[#EC4899]",
                    errors.address ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-gray-300"
                  )}
                  placeholder="Street, Building, Floor, Area..."
                />
                {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">Payment Method</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {['cash'].map((method) => (
                    <label key={method} className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:shadow-md transition-all group hover:border-[#EC4899]">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-[#EC4899] bg-gray-100 border-gray-300 focus:ring-[#EC4899] group-hover:bg-[#EC4899]/10"
                      />
                      <span className="ml-3 font-semibold capitalize text-gray-800">
                        {method === 'cash' ? 'Cash on Delivery' : 'InstaPay'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {errors.cart && <p className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-2xl text-center font-semibold">{errors.cart}</p>}

              <button
                type="submit"
                disabled={loading}
                className={cn(
                  "w-full bg-linear-to-r from-[#EC4899] to-pink-600 text-white py-5 px-8 rounded-2xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 flex items-center justify-center space-x-3",
                  loading && "opacity-50 cursor-not-allowed"
                )}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-7 w-7 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Place Order - EGP {grandTotal.toFixed(2)}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;