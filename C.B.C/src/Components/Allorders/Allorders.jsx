import React, { useState, useEffect, useContext, useMemo, useCallback } from 'react';
import axios from 'axios';
import { AuthContext } from '../../Context/AuthContext';
import { cn } from '../../lib/utils';

function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8000/api/orders?page=${page}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data.orders.data || []);
      } catch (err) {
        console.error(err.response?.data?.message || err.message || 'Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token, page]);

  // Search/filter logic
  const filteredOrders = useMemo(() => {
    if (!searchTerm.trim()) return orders;

    return orders.filter(order =>
      order.id.toString().includes(searchTerm) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some(item =>
        (item.product?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [orders, searchTerm]);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
    setExpandedOrder(null);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 bg-linear-to-br from-slate-50 to-indigo-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-32">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-[#EC4899] mb-8"></div>
            <h2 className="text-2xl font-bold text-gray-600">Loading your orders...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 bg-linear-to-br from-slate-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center py-32">
          <div className="w-32 h-32 mx-auto mb-12 bg-linear-to-br from-pink-100 to-pink-200 rounded-3xl flex items-center justify-center shadow-2xl">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
            No Orders Yet
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-md mx-auto">
            Your orders will appear here once you make purchases.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-linear-to-r from-[#EC4899] to-pink-600 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 bg-linear-to-br from-slate-50 via-blue-50/50 to-indigo-100">
      <div className="max-w-6xl mx-auto">
        {/* Header + Search */}
        <div className="text-center mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-linear-to-r from-[#EC4899] via-pink-600 to-rose-500 bg-clip-text text-transparent mb-6">
            Your Orders
          </h1>
          <div className="w-24 sm:w-32 h-1 bg-linear-to-r from-[#EC4899] to-pink-600 mx-auto rounded-full shadow-lg mb-12" />

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder={`Search ${orders.length} orders... (ID, status, product name)`}
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-14 pr-6 py-5 text-lg bg-white/80 backdrop-blur-xl rounded-3xl border-2 border-gray-200 focus:border-[#EC4899] focus:ring-4 focus:ring-pink-200/50 focus:outline-none shadow-xl transition-all duration-300 hover:shadow-2xl font-semibold placeholder-gray-500"
              />
              {searchTerm && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setExpandedOrder(null);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6 18 6-12 6 12M6 6h12v12H6V6z" />
                  </svg>
                </button>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-3">
              {filteredOrders.length} of {orders.length} orders shown
            </p>
          </div>
        </div>

        {/* Results Message */}
        {searchTerm && (
          <div className="mb-8 p-6 bg-linear-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl text-center">
            <p className="text-lg font-semibold text-pink-800">
              Showing results for "{searchTerm}"
              {filteredOrders.length === 0 && ' - No matches found'}
            </p>
          </div>
        )}

        {/* Orders Grid */}
        <div className="grid gap-8">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className={cn(
                "group bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 lg:p-10 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 hover:border-pink-200",
                expandedOrder === order.id ? 'ring-4 ring-pink-200/50 shadow-pink-500/25' : ''
              )}
            >
              {/* Order Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8 pb-8 border-b border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-linear-to-br from-[#EC4899] to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-2xl font-black text-white">#{order.id}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-6">
                  <div className={cn(
                    "px-6 py-3 rounded-2xl font-bold text-sm uppercase tracking-wide shadow-lg",
                    order.status === 'delivered' && 'bg-green-100 text-green-800 border-2 border-green-200',
                    order.status === 'pending' && 'bg-yellow-100 text-yellow-800 border-2 border-yellow-200',
                    order.status === 'processing' && 'bg-blue-100 text-blue-800 border-2 border-blue-200',
                    order.status === 'cancelled' && 'bg-red-100 text-red-800 border-2 border-red-200'
                  )}>
                    {order.status}
                  </div>

                  {/* Total */}
                  <div className="text-left">
                    <p className="md:text-3xl font-black text-[#EC4899]">EGP {parseFloat(order.total).toFixed(2)}</p>
                    <p className="text-sm text-gray-500">{order.items?.length || 0} items</p>
                  </div>
                </div>
              </div>

              {/* Toggle Items Button */}
              <button
                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                className="w-full flex items-center justify-center gap-3 py-4 px-8 bg-linear-to-r from-gray-100 to-gray-200 hover:from-pink-50 hover:to-pink-100 rounded-2xl font-semibold text-lg transition-all duration-300 group-hover:bg-pink-50 border-2 border-dashed border-gray-300 hover:border-pink-300 mb-6"
              >
                <svg className={cn(
                  "w-5 h-5 transition-transform duration-300",
                  expandedOrder === order.id ? 'rotate-180' : ''
                )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
                </svg>
                {expandedOrder === order.id ? 'Hide Items' : 'View Order Items'}
              </button>

              {/* Items List - Expandable */}
              {expandedOrder === order.id && (
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-6 p-6 bg-linear-to-r from-pink-50/50 to-white rounded-2xl border border-pink-100 hover:shadow-lg transition-all">
                      <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden shadow-md relative">
                        {item.product?.image ? (
                          <img
                            src={`http://localhost:8000/storage/${item.product.image}`}
                            alt={item.product.name}
                            className="w-full h-full object-cover rounded-xl"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <svg className="w-12 h-12 text-gray-400 absolute inset-0 m-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ display: item.product?.image ? 'none' : 'flex' }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-4V7m8 10v3m-8 4l-8-4m Asc 0 0l-8 4m8-4V7" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-lg text-gray-800 truncate">{item.product?.name || 'Product'}</h4>
                        <p className="text-sm text-gray-600 mb-1">Item #{item.id} - EGP {(parseFloat(item.price) || 0).toFixed(2)}</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-xl text-[#EC4899]">{item.quantity}</p>
                        <p className="text-sm text-gray-500">items</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-6 border-t border-gray-200 text-center">
                    <p className="text-2xl font-black text-gray-800">
                      Total: <span className="text-[#EC4899]">EGP {parseFloat(order.total).toFixed(2)}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-10">

          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="font-bold">
            Page {page || 1} of {orders?.last_page || 1}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, orders?.last_page || 1))}
            disabled={page === orders?.last_page}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

        {/* Stats Footer */}
        <div className="mt-20 pt-12 border-t-4 border-dashed border-pink-200/50">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50">
              <p className="text-4xl font-black text-[#EC4899]">{filteredOrders.length}</p>
              <p className="text-lg font-semibold text-gray-700 mt-2">Orders Shown</p>
            </div>
            <div className="p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50">
              <p className="text-4xl font-black text-green-600">{orders.filter(o => o.status === 'delivered').length}</p>
              <p className="text-lg font-semibold text-gray-700 mt-2">Delivered</p>
            </div>
            <div className="p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50">
              <p className="text-4xl font-black text-[#EC4899]">
                EGP {orders.reduce((sum, o) => sum + parseFloat(o.total), 0).toFixed(2)}
              </p>
              <p className="text-lg font-semibold text-gray-700 mt-2">Total Spent</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllOrders;

