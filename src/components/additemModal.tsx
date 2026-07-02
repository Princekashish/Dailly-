import { X } from 'lucide-react'
import React from 'react'
type Props = {
    isOpen: boolean,
    onClose: () => void
}
export default function AdditemModal({ isOpen, onClose }: Props) {
    const priceFields = [
        { key: "normal", label: "Normal Wash" },
        { key: "dryClean", label: "Dry Clean" },
        { key: "iron", label: "Iron" },
        { key: "wash_iron", label: "Wash + Iron" },
    ];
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
                            <select name="categories" id="" className='p-2 rounded-xl outline-none border border-gray-200'>
                                <option value="volvo">Hotel Line</option>
                                <option value="saab">Staff Clothes</option>
                                <option value="mercedes">Guest Clothes</option>

                            </select>
                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Item Name<span className='text-red-600'>*</span></label>
                            <input name="categories" id="" className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item name (e.g. Single Bedsheet)' />

                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Description<span className='text-red-600'>*</span></label>
                            <input name="categories" id="" className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item description' />

                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label htmlFor="" className='text-sm font-semibold'>Item Image<span className='text-red-600'>*</span></label>
                            <input name="categories" id="" className='p-2 rounded-xl outline-none border border-gray-200' placeholder='Enter item description' />

                        </div>
                        <div className='flex flex-col mt-5 gap-1'>
                            <label className='text-sm font-semibold'>
                                Pricing (₹) <span className="text-red-500">*</span>
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {priceFields.map(({ key, label }) => (
                                    <div key={key}>
                                        <span className="text-xs text-gray-500">{label}</span>
                                        <input
                                            type="number"
                                            placeholder="0.00"
                                            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none placeholder:text-gray-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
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
                                    className={`relative h-6 w-11 rounded-full transition-colors ${status ? "bg-green-500" : "bg-gray-300"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${status ? "translate-x-[22px]" : "translate-x-0.5"
                                            }`}
                                    />
                                </button>
                                <span className="text-sm text-gray-700">
                                    {status ? "Active" : "Inactive"}
                                </span>
                            </div>
                        </div>
                        <div className='flex justify-end'>
                            <button className='bg-green-200 rounded-xl flex  px-5 py-2  font-semibold text-sm'>Save</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
