"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { ProductForm, Category } from "@/utils/types";
import { API_BASE_URL } from "@/utils/api";


export default function EditProductPage() {
    const params = useParams();
    const router = useRouter();

    const category = params.category as string;
    const id = params.id as string;

    const [loading, setLoading] = useState(true);
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [newImages, setNewImages] = useState<File[]>([]);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [submitting, setSubmitting] = useState(false);


    const [form, setForm] = useState<ProductForm>({
        title: "",
        description: "",
        price: 0,
        mrp: 0,
        stock: 0,
        isActive: true,
        categoryId: {} as Category,
        images: [],
    });

    useEffect(() => {
        if (id) fetchProduct();
    }, [id]);

    // FETCH PRODUCT
    const fetchProduct = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/api/v1/product/${id}`);
            const product = res.data;

            setForm({
                title: product.title || "",
                description: product.description || "",
                price: product.price || 0,
                mrp: product.mrp || 0,
                stock: product.stock || 0,
                isActive: product.isActive ?? true,
                categoryId: product.categoryId || ({} as Category),
                images: [],
            });

            setExistingImages(product.images || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // INPUT CHANGE
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ADD NEW IMAGES (append, don't replace)
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setNewImages((prev) => [...prev, ...files]);
        }
        // Reset input so same file can be re-selected if needed
        e.target.value = "";
    };

    // REMOVE EXISTING IMAGE (from server)
    const removeExistingImage = (index: number) => {
        setExistingImages((prev) => prev.filter((_, i) => i !== index));
    };

    // REMOVE NEW IMAGE (not yet uploaded)
    const removeNewImage = (index: number) => {
        setNewImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await axios.delete(`${API_BASE_URL}/api/v1/product/${id}`);
            router.push("/products");
        } catch (err) {
            console.error(err);
            alert("Failed to delete product");
        } finally {
            setDeleting(false);
        }
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const formData = new FormData();

            formData.append("title", form.title);
            formData.append("description", form.description ?? "");
            formData.append("price", String(form.price));
            formData.append("mrp", String(form.mrp));
            formData.append("stock", String(form.stock));
            formData.append("isActive", String(form.isActive));

            // ✅ Send only the _id string, not the full object
            const categoryId = typeof form.categoryId === "object"
                ? (form.categoryId as Category)._id
                : form.categoryId;
            formData.append("categoryId", categoryId);

            // ✅ Send existing image URLs so backend knows what to keep
            existingImages.forEach((url) => {
                formData.append("existingImages", url);
            });

            // ✅ Send new image files
            newImages.forEach((file) => {
                formData.append("images", file);
            });

            await axios.put(
                `${API_BASE_URL}/api/v1/product/${id}`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            router.push("/products");
        } catch (err) {
            console.error(err);
            alert("Failed to update product");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading product...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 text-black">
            <div className="max-w-3xl mx-auto bg-white rounded-[28px] shadow-lg p-8">

                {/* HEADER */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 capitalize">
                            Category / {category.replace("-", " ")}
                        </p>
                        <h1 className="text-3xl font-bold mt-2">Edit Product</h1>
                    </div>
                    <button
                        type="button"
                        onClick={() => setDeleteModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                    </button>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* TITLE */}
                    <div>
                        <label className="block mb-2 font-medium">Product Title</label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter product title"
                            className="w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <label className="block mb-2 font-medium">Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Enter product description"
                            className="w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black resize-none"
                        />
                    </div>

                    {/* PRICE & MRP */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-2 font-medium">Price</label>
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="₹ Price"
                                className="w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">MRP</label>
                            <input
                                type="number"
                                name="mrp"
                                value={form.mrp}
                                onChange={handleChange}
                                placeholder="₹ MRP"
                                className="w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>
                    </div>

                    {/* IMAGES */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <label className="font-medium">Product Images</label>
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    id="imageUploadInput"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                                <label
                                    htmlFor="imageUploadInput"
                                    className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition cursor-pointer inline-block"
                                >
                                    + Add Image
                                </label>
                            </div>
                        </div>

                        <div className="flex gap-3 flex-wrap">

                            {/* EXISTING IMAGES (from server) */}
                            {existingImages.map((img, index) => (
                                <div
                                    key={`existing-${index}`}
                                    className="relative group w-24 h-24 rounded-xl overflow-hidden border border-gray-200"
                                >
                                    <img src={img} className="w-full h-full object-cover" alt="existing" />
                                    <button
                                        type="button"
                                        onClick={() => removeExistingImage(index)}
                                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition"
                                    >
                                        ✕
                                    </button>
                                    {/* Badge to distinguish */}
                                    <span className="absolute bottom-1 left-1 text-[10px] bg-black/50 text-white px-1 rounded">
                                        saved
                                    </span>
                                </div>
                            ))}

                            {/* NEW IMAGES (selected but not yet uploaded) */}
                            {newImages.map((file, index) => (
                                <div
                                    key={`new-${index}`}
                                    className="relative group w-24 h-24 rounded-xl overflow-hidden border-2 border-dashed border-blue-400"
                                >
                                    <img
                                        src={URL.createObjectURL(file)}
                                        className="w-full h-full object-cover"
                                        alt="new preview"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeNewImage(index)}
                                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition"
                                    >
                                        ✕
                                    </button>
                                    {/* Badge to distinguish */}
                                    <span className="absolute bottom-1 left-1 text-[10px] bg-blue-500 text-white px-1 rounded">
                                        new
                                    </span>
                                </div>
                            ))}

                        </div>

                        {(existingImages.length === 0 && newImages.length === 0) && (
                            <p className="text-sm text-gray-400 mt-3">No images added yet.</p>
                        )}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 active:scale-95 transition flex items-center justify-center gap-2 min-w-[160px]"
                        >
                            {submitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                "Update Product"
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="border border-gray-300 px-6 py-3 rounded-2xl hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>
                    </div>


                </form>
            </div>
            {deleteModalOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-96 shadow-xl space-y-4">

                        {/* ICON */}
                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>

                        {/* TEXT */}
                        <div className="text-center">
                            <h2 className="text-lg font-semibold">Delete Product</h2>
                            <p className="text-gray-500 text-sm mt-1">
                                Are you sure you want to delete{" "}
                                <span className="font-medium text-black">{form.title}</span>?
                                This action cannot be undone.
                            </p>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setDeleteModalOpen(false)}
                                disabled={deleting}
                                className="flex-1 border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={deleting}
                                className="flex-1 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 active:scale-95 transition flex items-center justify-center"
                            >
                                {deleting ? (
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    "Delete"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}