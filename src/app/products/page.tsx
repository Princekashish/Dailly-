"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Category, Product } from "@/utils/types";
import axios from "axios";
import { API_BASE_URL } from "@/utils/api";

// SWIPER
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);


  const fetchProducts = async (categoryId?: string, title?: string) => {
    try {
      setLoading(true);
      const params: Record<string, string> = {};
      if (title) params.title = title;
      if (categoryId) params.categoryId = categoryId;

      const res = await axios.get(`${API_BASE_URL}/api/v1/product`, { params });
      setItems(res.data || []);
      console.log("Fetched products:", res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/v1/categories`);

      setCategories(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch categories", err);
      setCategories([]);
    }
  };

  console.log(items);


  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 text-black">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <div className="flex gap-2 ">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") fetchProducts(selectedCategoryId, searchTitle);
            }}
            className="w-1/2 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button
            onClick={() => fetchProducts(selectedCategoryId, searchTitle)}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Search
          </button>

          <select
            value={selectedCategoryId}
            onChange={(e) => {
              const categoryId = e.target.value;
              console.log("Selected category ID:", categoryId);
              setSelectedCategoryId(categoryId);
              fetchProducts(categoryId, searchTitle);
            }}
            className="px-4 py-2 border rounded"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <Link
          href="/products/add"
          className="hidden md:inline-flex bg-black text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition"
        >
          + Add Product
        </Link>
      </div>

      {loading ? (
        <div className="text-center mt-20 text-gray-500">
          Loading products...
        </div>
      ) : items.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-xl font-medium text-gray-700">
            No products found
          </h2>

          <p className="text-gray-500 mt-2">
            Start by adding your first product
          </p>

          <Link
            href="/products/add"
            className="inline-block mt-6 bg-black text-white px-5 py-2 rounded-lg hover:scale-105 active:scale-95 transition"
          >
            Add Product
          </Link>
        </div>
      ) : (
        <>
          {/* Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {items.map((p) => {
              const images =
                p.images?.length > 0
                  ? [...p.images].reverse()
                  : ["/placeholder.png"];

              return (
                <div
                  key={p._id}
                  className="bg-white rounded-[28px] shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 "
                >
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    <Swiper
                      modules={[Pagination]}
                      pagination={{
                        clickable: true,
                      }}
                      spaceBetween={0}
                      slidesPerView={1}
                      loop={images.length > 1}
                      className="h-full product-swiper"
                    >
                      {images.map((img, idx) => (
                        <SwiperSlide key={idx}>
                          <img
                            src={img}
                            alt={p.title}
                            className="w-full h-64 object-contain "
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    {/* Badge */}
                    {/* <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold">
                      Best Seller
                    </div> */}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-2xl font-bold line-clamp-1 capitalize">
                      {p.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-1 capitalize">
                      {p.description ||
                        "No description available"}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="bg-gray-100 px-4 py-2 rounded-full">
                        <span className="text-lg font-bold">
                          ₹{Number(p.price).toLocaleString("en-IN")}
                        </span>

                        {p.mrp && (
                          <span className="text-sm text-gray-400 line-through ml-2">
                            ₹{Number(p.mrp).toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/products/${p.categoryId.name}/${p._id}`}
                        className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 active:scale-95 transition"
                      >
                        Edit
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Add Button */}
          <Link
            href="/products/add"
            className="fixed bottom-6 right-6 bg-black text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 active:scale-95 transition"
          >
            +
          </Link>
        </>
      )}

      <style jsx global>{`
            .product-swiper .swiper-pagination-bullet {
              background: white;
              opacity: 0.6;
              width: 8px;
              height: 8px;
              transition: all 0.3s ease;
            }

            .product-swiper .swiper-pagination-bullet-active {
              background: black;
              opacity: 1;
              width: 22px;
              border-radius: 9999px;
            }

            .product-swiper .swiper-pagination {
              bottom: 12px !important;
            }
          `}</style>
    </div>
  );
}