"use client"
import { LaundryCategory, LaundryItems } from '@/utils/types';
import axios from 'axios';
import { X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
type Props = {
    isOpen: boolean;
    onClose: () => void;
    mode: "create" | "edit";
    item: LaundryItems | null;
    categories: LaundryCategory[];
    onSuccess: () => Promise<void>;
};
export default function AdditemModal({ isOpen, onClose, mode, item, categories, onSuccess }: Props) {
    const priceFields = [
        { key: "normal", label: "Normal Wash" },
        { key: "dryClean", label: "Dry Clean" },
        { key: "iron", label: "Iron" },
        { key: "washIron", label: "Wash + Iron" },
    ];

    const defaultFormData = {
        category: "",
        name: "",
        description: "",
        image: "",
        isActive: true,
        price: {
            normal: 0,
            dryClean: 0,
            iron: 0,
            washIron: 0,
        },
    };
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState(defaultFormData);

    useEffect(() => {
        if (mode === "edit" && item) {
            setFormData({
                category: item.category?._id ?? "",
                name: item.name ?? "",
                description: item.description ?? "",
                image: item.image ?? "",
                isActive: item.isActive ?? true,
                price: {
                    normal: item.price?.normal ?? 0,
                    dryClean: item.price?.dryClean ?? 0,
                    iron: item.price?.iron ?? 0,
                    washIron: item.price?.washIron ?? 0,
                },
            });
        } else {
            setFormData(defaultFormData);
        }
    }, [mode, item]);


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePriceChange = (
        key: keyof typeof formData.price,
        value: string
    ) => {
        setFormData((prev) => ({
            ...prev,
            price: {
                ...prev.price,
                [key]: Number(value),
            },
        }));
    };

    console.log(formData);


    const handleSubmit = async () => {
        try {
            setLoading(true);

            let res;

            if (mode === "create") {

                res = await axios.post(
                    `http://localhost:4000/api/v1/laundary/items`,
                    formData
                );

            } else {

                res = await axios.put(
                    `http://localhost:4000/api/v1/laundary/items/${item?._id}`,
                    formData
                );

            }

            if (res.data.success) {
                setFormData({
                    category: "",
                    name: "",
                    description: "",
                    image: "",
                    isActive: true,
                    price: {
                        normal: 0,
                        dryClean: 0,
                        iron: 0,
                        washIron: 0,
                    },
                })
                if (res.data.success) {
                    setFormData(defaultFormData);

                    await onSuccess();

                    onClose();
                }
            }
        } catch (error: any) {
            console.log(error.response?.data);
            console.log(error.response?.status);
        } finally {
            setLoading(false);
        }
    };





    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
            <div className='w-full max-w-xl rounded-2xl bg-white shadow-xl max-h-[90vh] overflow-y-auto p-4'>
                <div>
                    <div className='flex justify-between items-start'>
                        <div className='flex flex-col leading-3'>
                            <h1 className='font-semibold text-lg tracking-tight'>Add New item</h1>
                            <span className='text-sm text-[#aeaeae]'>Add a new item under a category</span>
                        </div>
                        <button onClick={onClose}><X /></button>
                    </div>
                    <div >
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Select Categories <span className='text-red-600'>*</span></label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="p-2 rounded-xl outline-none border border-gray-200 capitalize"
                            >
                                <option value="" className='capitalize'>Select Category</option>

                                {categories.map((category) => (
                                    <option
                                        key={category._id}
                                        value={category._id}
                                        className='capitalize'
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Item Name<span className='text-red-600'>*</span></label>
                            <input name="name"
                                value={formData.name}
                                onChange={handleChange} className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item name (e.g. Single Bedsheet)' />
                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Description<span className='text-red-600'>*</span></label>
                            <input name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item description' />

                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Item Image<span className='text-red-600'>*</span></label>
                            <input name="image"
                                value={formData.image}
                                onChange={handleChange} className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item description' />
                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label className='text-sm font-semibold'>
                                Pricing (₹) <span className="text-red-500">*</span>
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {priceFields.map(({ key, label }) => (
                                    <div key={key}>
                                        <span className="text-xs text-gray-500">
                                            {label}
                                        </span>
                                        <input
                                            type="number"
                                            value={formData.price[key as keyof typeof formData.price]}
                                            onChange={(e) =>
                                                handlePriceChange(
                                                    key as keyof typeof formData.price,
                                                    e.target.value
                                                )
                                            }
                                            placeholder="0.00"
                                            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label className='text-sm font-semibold text-gray-800'>
                                Status
                            </label>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            isActive: !prev.isActive,
                                        }))
                                    }
                                    className={`relative h-6 w-11 rounded-full transition-colors ${formData.isActive ? "bg-green-500" : "bg-gray-300"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${formData.isActive
                                            ? "translate-x-1.5"
                                            : "translate-x-0.5"
                                            }`}
                                    />
                                </button>
                                <span className="text-sm text-gray-700">
                                    {formData.isActive ? "Active" : "Inactive"}
                                </span>
                            </div>
                        </div>
                        <div className='flex justify-end'>
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={loading}
                                className='bg-green-500 text-white rounded-xl px-5 py-2 font-semibold text-sm disabled:opacity-50'>  {loading
                                    ? "Saving..."
                                    : mode === "create"
                                        ? "Save"
                                        : "Update"}</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
