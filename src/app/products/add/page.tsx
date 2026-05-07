"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Category, ProductForm } from "@/utils/types";
import { API_BASE_URL } from "@/utils/api";

export default function AddProductPage() {
    const router = useRouter();
    const [categoryList, setCategoryList] = useState<Category[]>([]);
    const [form, setForm] = useState<ProductForm>({
        title: "",
        description: "",
        images: [],
        price: 0,
        mrp: 0,
        stock: 0,
        categoryId: { _id: "", name: "" },
        isActive: true,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [addingCategory, setAddingCategory] = useState(false);

    // Fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}/api/v1/categories`);
                setCategoryList(res.data.data);

            } catch (err) {
                console.error("Failed to fetch categories:", err);
            }
        };
        fetchCategories();
    }, []);


    const handleAddCategory = async () => {
        if (!newCategoryName.trim()) return;
        setAddingCategory(true);
        try {
            const res = await axios.post(`${API_BASE_URL}/api/v1/categories`, {
                name: newCategoryName.trim(),
            });
            setCategoryList([...categoryList, res.data.data]);
            setForm({ ...form, categoryId: { _id: res.data.data._id, name: res.data.data.name } });
            setNewCategoryName("");
            setShowCategoryModal(false);
        } catch (err) {
            console.error("Failed to add category:", err);
        } finally {
            setAddingCategory(false);
        }
    };

    // Handle form field changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        const fieldName = name as keyof ProductForm;
        const fieldValue = type === "number" ? +value : value;

        setForm((prev) => ({
            ...prev,
            [fieldName]: fieldValue,
        } as ProductForm));
    };

    // Handle image upload
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        const files = Array.from(e.target.files);
        setForm({ ...form, images: [...form.images, ...files] });
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.title || form.images.length === 0 || !form.categoryId._id) {
            return setError("Title, category, and at least one image are required.");
        }

        setError("");
        setLoading(true);


        try {
            const formData = new FormData();
            formData.append("title", form.title);
            formData.append("description", form.description || "");
            formData.append("price", form.price.toString());
            formData.append("mrp", form.mrp?.toString() || "0");
            formData.append("stock", form.stock.toString());
            formData.append("isActive", form.isActive.toString());
            formData.append("categoryId", form.categoryId._id);

            const imageFiles = form.images.filter(
                (image): image is File => image instanceof File
            );
            imageFiles.forEach((file) => formData.append("images", file));

            await axios.post(`${API_BASE_URL}/api/v1/product/list-product`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            router.push("/products");
        } catch (err) {
            console.error(err);
            setError("Failed to add product. Try again.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen text-black bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-6 space-y-8">
                <h1 className="text-2xl font-semibold">Add New Product</h1>
                <form className="grid grid-cols-1 lg:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                    {/* Left Column */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Product Name</label>
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Product title"
                                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={6}
                                placeholder="Describe your product"
                                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                            />
                        </div>

                        {/* Category */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Category</label>
                            <select
                                name="categoryId"
                                value={form.categoryId._id}
                                onChange={(e) => {
                                    if (e.target.value === "add-new") {
                                        setShowCategoryModal(true);
                                        return;
                                    }
                                    const selected = categoryList.find((c) => c._id === e.target.value);
                                    if (selected)
                                        setForm({ ...form, categoryId: { _id: selected._id, name: selected.name } });
                                }}
                                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition "
                            >
                                <option value="">Select category</option>
                                {categoryList.map((c) => (
                                    <option key={c._id} value={c._id} className="hover:bg-red-400">
                                        {c.name}
                                    </option>
                                ))}
                                <option value="add-new">Add new category</option>
                            </select>
                        </div>

                        {/* Inventory */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium">Stock</label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={form.stock}
                                    onFocus={(e) => e.target.select()}
                                    onChange={handleChange}
                                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Product Images */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Product Images</label>
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                            />
                            <div className="flex flex-wrap gap-2 mt-2">
                                {form.images.map((img, idx) => {
                                    const src = typeof img === "string" ? img : URL.createObjectURL(img);
                                    return (
                                        <div key={idx} className="relative w-20 h-20">
                                            <img
                                                src={src}
                                                alt={`preview ${idx}`}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium">Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onFocus={(e) => e.target.select()}
                                    onChange={handleChange}
                                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Compare at Price (₹)</label>
                                <input
                                    type="number"
                                    name="mrp"
                                    value={form.mrp}
                                    onFocus={(e) => e.target.select()}
                                    onChange={handleChange}
                                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    {error && <p className="text-red-500 col-span-full">{error}</p>}
                    <div className="col-span-full flex justify-end gap-4 mt-4">
                        <button
                            type="button"
                            onClick={() => router.push("/products")}
                            className="px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 rounded-lg bg-black text-white hover:bg-black/90 active:scale-95 transition flex items-center justify-center"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                "Add Product"
                            )}
                        </button>
                    </div>
                </form>

                {showCategoryModal && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                        <div className="bg-white p-6 rounded-xl w-96 space-y-4">
                            <h2 className="text-lg font-semibold">Add New Category</h2>
                            <input
                                type="text"
                                placeholder="Category name"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-black/20 transition"
                            />
                            <div className="flex justify-end gap-4 mt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCategoryModal(false)}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleAddCategory}
                                    disabled={addingCategory}
                                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-black/90 transition"
                                >
                                    {addingCategory ? "Adding..." : "Add Category"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}