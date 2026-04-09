import React from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from "react-router-dom";
import bg from "../../assets/light-pastel-blue-sky-small-clouds-background-with-space-your-own-text_483040-1891.jpg"

function Footer() {
  const location = useLocation();

  const mapUrl = "https://www.google.com/maps/place/%D8%B9%D8%B7%D9%88%D8%B1+%D8%B1%D9%85%D8%A7%D9%84%E2%80%AD/@30.1326657,31.3364991,3a,75y/data=!3m8!1e2!3m6!1sCIABIhBKJvPq4ObGLr-O06PQfW2a!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAHVAweov3RP6WjXO_NbFL9sbiHvbrL1FQFFuR8pcCMI1oAheWlREYJs_PPN0hjmAT7R_NRsxItPdLRsTEROHAycHh3JS29ROP6UigKHN9mrtv5TOBb-F2W8I-GqHyAjqcYYF_dfcbpDXv2Ij5UI%3Dw86-h129-k-no!7i2773!8i4160!4m7!3m6!1s0x145815001c759ff9:0x5731cfe1aafd65e3!8m2!3d30.1327116!4d31.3364983!10e5!16s%2Fg%2F11yw2tbc5v?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D ";

  const hideFooter =
    location.pathname === "/login" ||
    location.pathname === "/register";

  if (hideFooter) return null;

  return (
    <footer className="backdrop-blur-xl bg-cover relative overflow-hidden" style={{ backgroundImage: `url(${bg})` }} >
      {/* Background decor */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-48 h-48 sm:w-72 sm:h-72 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-56 h-56 sm:w-80 sm:h-80 bg-rose-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 text-[#EC4899]">
          {/* Brand & Newsletter */}
          <div className="space-y-4 sm:space-y-6 col-span-1 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block">
              <span className="text-3xl lg:text-5xl font-black bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
                C.B.C
              </span>
            </Link>
            <p className="text-2xl text-[#EC4899] leading-relaxed max-w-sm">
              Premium perfumes for every occasion. Discover luxury scents that captivate.
            </p>
          </div>

          <div className='flex flex-nowrap mb-5 md:mb-0'>
            {/* Shop Links */}
            <div className="sm:pt-4 lg:pt-0 flex-1 min-w-0">
              <h3 className="text-3xl font-bold text-[#EC4899] mb-4 sm:mb-6 border-b-4 border-white/20 pb-2 sm:pb-3">Shop</h3>
              <ul className="flex flex-row gap-6 sm:gap-8 space-y-2 sm:space-y-3 text-sm sm:text-base">
                <div className="flex-1 min-w-0">
                  <li><Link to="/" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Home</Link></li>
                  <li><Link to="/men" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Men</Link></li>
                  <li><Link to="/women" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Women</Link></li>
                  <li><Link to="/unisex" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Unisex</Link></li>
                </div>
                <div className="flex-1 min-w-0">
                  <li><Link to="/home" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Categories</Link></li>
                  <li><Link to="/cart" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Cart</Link></li>
                  <li><Link to="/wishlist" className="text-[#EC4899] text-2xl hover:text-pink-400 font-medium transition-all duration-300 hover:translate-x-2 block group py-1">Wishlist</Link></li>
                </div>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="sm:pt-4 lg:pt-0 md:ms-2">
            <h3 className="text-3xl font-bold text-[#EC4899] mb-4 sm:mb-6 border-b-4 border-white/20 pb-2 sm:pb-3">Contact</h3>
            <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <li className="flex items-start space-x-3 text-[#EC4899] py-1">
                <i className="fas fa-phone mt-1 text-pink-400"></i>
                <span className='text-2xl'>01285458857</span>
              </li>
              <li className="flex items-start space-x-3 text-[#EC4899] py-1">
                <i className="fas fa-envelope mt-1 text-pink-400"></i>
                <span className='text-2xl'>raaeshawqyhakeem@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3 text-[#EC4899] py-1">
                <i className="fas fa-map-marker-alt mt-1 text-pink-400"></i>
                <span className='text-2xl'>cairo . egypt </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 sm:pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#EC4899]">
            <span className='text-xl'>© 2024 C.B.C Perfumes. All rights reserved.</span>
            <div className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-4 sm:flex-nowrap">
              <a href="https://www.facebook.com/profile.php?id=100067778641647" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-all duration-300 p-2.5 rounded-xl hover:bg-white/10 backdrop-blur-sm shrink-0">
                <i className="fab fa-facebook-f text-2xl group-hover:rotate-12"></i>
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://wa.me/1285458857" target="_blank" rel="noopener noreferrer" className="group hover:text-pink-400 transition-all duration-300 p-2.5 rounded-xl hover:bg-white/10 backdrop-blur-sm shrink-0">
                <i className="fab fa-whatsapp text-2xl group-hover:rotate-12"></i>
                <span className="sr-only">WhatsApp</span>
              </a>
              <a href="https://www.instagram.com/c.b.c2512026" target="_blank" rel="noopener noreferrer" className="group hover:text-pink-400 transition-all duration-300 p-2.5 rounded-xl hover:bg-white/10 backdrop-blur-sm shrink-0">
                <i className="fab fa-instagram text-2xl group-hover:rotate-12"></i>
                <span className="sr-only">Instagram</span>
              </a>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="group hover:text-pink-400 transition-all duration-300 p-2.5 rounded-xl hover:bg-white/10 backdrop-blur-sm shrink-0">
                <i className="fab fa-map-marker-alt text-2xl group-hover:rotate-12"></i>
                <span className="sr-only">Map</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

