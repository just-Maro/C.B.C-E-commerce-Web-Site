import React from 'react';
import { Link } from 'react-router-dom';

function Error() {
  return (
    <section className='mt-12'>
      <div className="bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-md w-full mx-auto text-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 sm:p-12 shadow-2xl">
          {/* Error code */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-linear-to-r from-pink-500 via-rose-500 to-pink-600 rounded-3xl shadow-2xl mx-auto mb-4">
              <i className="fas fa-exclamation-triangle text-white text-2xl"></i>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 bg-clip-text text-transparent mb-4 tracking-tight">
              404
            </h1>
          </div>

          {/* Message */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-6">
            Oops! Page Not Found
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 leading-relaxed max-w-sm mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Don&apos;t worry, we&apos;ll get you back on track.
          </p>

          {/* Action button */}
          <Link
            to="/"
            className="inline-flex items-center px-8 py-4 bg-linear-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-500/50 backdrop-blur-sm"
          >
            <i className="fas fa-home mr-2"></i>
            Go Home
          </Link>

          {/* Subtle footer */}
          <p className="mt-10 text-sm text-gray-400">
            Error Code: 404 | CBC Ecommerce © 2024
          </p>
        </div>
      </div>
    </section>
  );
}

export default Error;
