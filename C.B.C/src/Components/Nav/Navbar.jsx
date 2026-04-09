import React, { useContext, useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import bgImg from './../../assets/WhatsApp Image 2026-01-03 at 9.08.09 PM.jpeg'
import { AuthContext } from '@/Context/AuthContext'
import { CartContext } from '@/Context/CartContext'
import { WishlistContext } from '@/Context/WishListcontext'


function Navbar() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { token, setToken } = useContext(AuthContext);
  const { numOfItems, saveCartToLocal } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  async function logout() {
    await saveCartToLocal();
    localStorage.removeItem("tkn")
    setToken(null)
    navigate("/login")
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <nav className="fixed h-16 w-full top-0 left-0 right-0 z-100 border-b border-gray-200 text-[#EC4899] bg-cover" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">

        {/* 1. LEFT: Logo */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter z-110">
            C.B.C
          </Link>
        </div>

        <div className={`absolute md:relative top-16 md:top-0 right-4 md:right-0 w-52 md:w-auto p-4 md:p-0 bg-white md:bg-transparent border
                         md:border-none rounded-xl shadow-xl md:shadow-none transition-all duration-300 origin-top-right
    ${isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none md:scale-100 md:opacity-100 md:pointer-events-auto"} 
    z-105 flex-1
  `}
        >
          <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8 font-bold">
            <li><NavLink to="/" onClick={() => setIsOpen(false)} className="hover:opacity-70 transition text-sm md:text-base">Home</NavLink></li>

            {/* Shop Dropdown */}
            <li className="relative group w-full md:w-auto text-center">
              <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center justify-center w-full hover:opacity-70 transition text-sm md:text-base">
                Shop
                <svg className={`w-3 h-3 ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="md:absolute top-full left-1/2 md:-translate-x-1/2 mt-2 bg-white border rounded-lg shadow-lg w-full md:w-40 overflow-hidden text-xs md:text-sm">
                  {['Men', 'Women', 'Unisex'].map(item => (
                    <NavLink
                      key={item}
                      to={`/${item.toLowerCase()}`}
                      className="block px-4 py-2 hover:bg-pink-50 transition text-[#EC4899]"
                      onClick={() => { setIsDropdownOpen(false); setIsOpen(false); }}
                    >
                      {item}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            <li><NavLink to="/wishlist" onClick={() => setIsOpen(false)} className="relative font-bold text-sm hover:opacity-70 md:text-base">Wishlist
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-2xs w-4 h-4 flex items-center justify-center rounded-full font-bold">{wishlist.length}</span>
              )}
            </NavLink></li>
            <li><NavLink to="/cart" onClick={() => setIsOpen(false)} className="relative font-bold text-sm hover:opacity-70 md:text-base">Cart
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-2xs w-4 h-4 flex items-center justify-center rounded-full font-bold">{numOfItems}</span>
            </NavLink></li>

            <li><NavLink to="/allorders" onClick={() => setIsOpen(false)} className="font-bold text-sm hover:opacity-70 md:text-base">Orders</NavLink></li>

            <li className="md:hidden w-full">
              <NavLink
                to={token ? "#" : "/login"}
                onClick={token ? () => { logout(); setIsOpen(false); } : () => setIsOpen(false)}
                className="block w-full py-2 bg-[#EC4899] hover:bg-white text-white hover:text-[#EC4899] rounded-lg text-sm text-center font-black uppercase border-2 border-[#EC4899]"
              >
                {token ? "LOGOUT" : "LOGIN"}
              </NavLink>
            </li>
          </ul>
        </div>

        {/* 3. RIGHT: Desktop Actions & Hamburger */}
        <div className="flex-1 flex justify-end items-center space-x-4">
          {/* Desktop Only Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink
              to={token ? "#" : "/login"}
              onClick={token ? logout : null}
              className="px-4 py-1.5 border-2 border-[#EC4899] rounded-full text-xs font-black bg-white hover:bg-[#EC4899] hover:text-white transition"
            >
              {token ? "LOGOUT" : "LOGIN"}
            </NavLink>
          </div>

          {/* Hamburger Button (Original Style) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-md bg-white border-2 border-[#EC4899] z-110"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute w-6 h-0.5 bg-[#EC4899] transition-all duration-300 
          ${isOpen ? "rotate-45" : "-translate-y-2"}`}
            />
            <span
              className={`absolute w-6 h-0.5 bg-[#EC4899] transition-all duration-300 
          ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute w-6 h-0.5 bg-[#EC4899] transition-all duration-300 
          ${isOpen ? "-rotate-45" : "translate-y-2"}`}
            />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
