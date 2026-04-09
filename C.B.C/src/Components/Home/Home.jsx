import { ThreeCircles } from "react-loader-spinner";
import { Link } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import heroImg from "./../../assets/Gemini_Generated_Image_avjk0ravjk0ravjk.webp";
import { useMemo, useState } from "react";
import bgImg from './../../assets/WhatsApp Image 2026-01-03 at 9.08.09 PM.jpeg'
import img1 from "../../../src/assets/WhatsApp Image 2026-04-04 at 5.01.54 PM.webp"
import img2 from "../../../src/assets/WhatsApp Image 2026-04-04 at 5.01.55 PM.webp"
import img3 from "../../../src/assets/WhatsApp Image 2026-04-04 at 5.01.56 PM.webp"
import img4 from "../../../src/assets/WhatsApp Image 2026-04-04 at 5.01.57 PM.webp"
import BestSellers from "../BestSeller/BestSeller";


function Home() {

  async function getCategories() {
    const { data } = await axios.get("http://localhost:8000/api/categories");
    return data;
  }

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 1000 * 60,
  });
  const imgs = [img4, img1, img2, img3]
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = useMemo(() => {
    if (!searchTerm.trim()) return categories?.categories || [];
    return (categories?.categories || []).filter(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [categories, searchTerm]);

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center bg-white">
        <ThreeCircles
          visible={true}
          height="100"
          width="100"
          color="#EC4899"
        />
      </div>
    );
  }

  return (
    <>
      <div className="mt-18 mb-12 max-w-6xl pb-4 border-b-4 mx-auto">
        <img className="w-full h-100 object-cover rounded-lg mb-6" src={heroImg} alt="Hero Image" />
        <h1 className="text-3xl text-center font-bold mb-6">Categories</h1>
        <div className="line1"></div>
        <div className="line2"></div>

        {/* Search Bar */}
        <div className="p-8">
          <div className="relative">
            <input
              type="text"
              placeholder={`Search ${categories?.categories?.length || 0} categories...`}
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
              Showing {filteredCategories.length} of {categories?.categories?.length || 0} categories
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-2 gap-6">
          {filteredCategories.map(category => (
            <Link
              key={category.id}
              to={`/categories/${category.id}`}
              className="shadow-xl rounded-lg py-6 flex flex-col items-center hover:scale-105 transform transition" style={{ backgroundImage: `url(${bgImg})` }}
            >
              <img className="w-56 h-50 object-cover rounded-lg" src={imgs[category.id - 1]} alt={category.name} />

              <h2 className="text-xl font-semibold">{category.name}</h2>
            </Link>
          ))}
        </div>
      </div>
      <BestSellers />
    </>
  );

}

export default Home;