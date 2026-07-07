"use client"
import { BedSingle, EllipsisVertical, Pencil, Shirt, Trash2, UsersRound } from 'lucide-react';
import { useEffect, useState } from 'react'
import AdditemModal from './additemModal';
import axios from 'axios';
import { LaundryCategory, LaundryItems } from '@/utils/types';
// import AddItemModal from './additemModal';

export default function Laundryservice() {
    const [mode, setMode] = useState<"create" | "edit">("create");
    const [selectedItem, setSelectedItem] = useState<LaundryItems | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [laundryCategory, setLaundryCategory] = useState<LaundryCategory[]>([])
    const [laundryItems, setLaundryItems] = useState<LaundryItems[]>([])
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [loading, setLoading] = useState(false);


    const laundryService = async () => {
        const request = await axios.get(`http://localhost:4000/api/v1/laundary/categories`)
        setLaundryCategory(request.data.data);

    }
    const laundryItem = async () => {
        const request = await axios.get(`http://localhost:4000/api/v1/laundary/items`)
        setLaundryItems(request.data.data)

    }


    useEffect(() => {
        laundryService()
        laundryItem()

    }, [])



    const handleModal = () => {
        setMode("create");
        setSelectedItem(null);
        setIsModalOpen(true);
    };
    const handleCloseModal = () => {
        setIsModalOpen(false)

    }

    const handleEdit = (id: string) => {
        const item = laundryItems.find((item) => item._id === id);

        if (!item) return;

        setMode("edit");
        setSelectedItem(item);
        setIsModalOpen(true);

    };

    const handleDelete = async () => {
        if (!selectedItem) return;

        try {
            setLoading(true);

            await axios.delete(
                `http://localhost:4000/api/v1/laundary/items/${selectedItem._id}`
            );

            setLaundryItems((prev) =>
                prev.filter((item) => item._id !== selectedItem._id)
            );

            setDeleteOpen(false);
            setSelectedItem(null);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }


        await laundryItem();
    };

    return (
        <div className='flex flex-col gap-5 '>
            {
                laundryCategory.map((category) => {
                    const categoryItems = laundryItems.filter(
                        (items) => items.category._id === category._id
                    );

                    return (
                        (
                            <div key={category._id} className='border border-[#f2f2f2] rounded-xl py-4 shadow bg-white' >
                                <div className='flex justify-between items-center px-3'>
                                    <div className='flex justify-start items-center gap-2'>
                                        <div className='bg-green-100 p-2 rounded-xl'>
                                            <BedSingle />
                                        </div>
                                        <div className='flex flex-col'>
                                            <h1 className='text-sm font-semibold capitalize'>{category.name}</h1>
                                            <span className='text-sm text-[#a1a1a1] tracking-tight '>{category.description}</span>
                                        </div>
                                    </div>

                                    <div className='flex justify-center items-center gap-3 '>
                                        <div className={`rounded-3xl border ${category.isActive ? "border-green-500 bg-green-100 " : "border-red-600 bg-red-100"}  px-5 py-1`}>

                                            {category.isActive ? (
                                                <h1 className='capitalize text-sm font-semibold text-green-600'>Active</h1>
                                            ) : (
                                                <h1 className='capitalize text-sm font-semibold text-red-600'>Not Active</h1>
                                            )}

                                        </div>
                                        <button onClick={handleModal} className=' rounded-lg border border-[#bbbbbb] px-5 py-1 text-green-600 text-sm'>+ Add items</button>
                                        <button className='flex justify-center items-center gap-1  rounded-lg border border-[#9f9f9f] text-sm px-5 py-1 '><Pencil size="18" />Edit categories</button>
                                        <EllipsisVertical size="18" color="#a6a09b" />
                                    </div>
                                </div>
                                <div className="mt-5 overflow-x-auto ">
                                    <table className="w-full border-separate border-spacing-y-0 ">
                                        <thead className='border border-[#f2f2f2] bg-gray-100   '>
                                            <tr className="text-left text-sm tracking-tight text-gray-500 rounded-t-full">
                                                <th className="px-4 py-2 ">Item Name</th>
                                                <th className="px-4 py-2 ">Normal Price (₹)</th>
                                                <th className="px-4 py-2 ">Dry Clean (₹)</th>
                                                <th className="px-4 py-2 ">Iron (₹)</th>
                                                <th className="px-4 py-2 ">Wash + Iron(₹)</th>
                                                <th className="px-4 py-2  text-center">Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody className='border '>
                                            {categoryItems.length > 0 ? (
                                                categoryItems.map((item) => {
                                                    return (
                                                        (
                                                            <tr
                                                                key={item._id}
                                                                className="  border-gray-100  "
                                                            >

                                                                <td className="px-4 text-sm  border-b py-1 border-gray-100  font-medium capitalize">
                                                                    {item.name}
                                                                </td>

                                                                <td className="px-4 text-sm border-b py-1 border-gray-100 ">
                                                                    {item.price.normal}
                                                                </td>

                                                                <td className="px-4 text-sm border-b py-1 border-gray-100 ">
                                                                    {item.price.dryClean
                                                                        ? `${item.price.dryClean}`
                                                                        : "-"}
                                                                </td>
                                                                <td className="px-4 text-sm  border-b py-1 border-gray-100 ">
                                                                    {item.price.iron
                                                                        ? `${item.price.iron}`
                                                                        : "-"}
                                                                </td>
                                                                <td className="px-4 text-sm  border-b py-1 border-gray-100 ">
                                                                    {item.price.washIron
                                                                        ? `${item.price.washIron}`
                                                                        : "-"}
                                                                </td>

                                                                <td className="px-4  text-center border-b py-1 border-gray-100 ">
                                                                    <button onClick={() => handleEdit(item._id)} className="text-green-600 hover:underline mr-3">
                                                                        <Pencil size="17" />
                                                                    </button>

                                                                    <button onClick={() => {
                                                                        setSelectedItem(item);
                                                                        setDeleteOpen(true);
                                                                    }} className="text-red-500 hover:underline">
                                                                        <Trash2 size="17" />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        )
                                                    )
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className="text-center py-5 text-gray-500">
                                                        No items found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )
                    )
                })
            }

            {
                isModalOpen && (
                    <AdditemModal
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                        mode={mode}
                        item={selectedItem}
                        categories={laundryCategory}
                        onSuccess={laundryItem}
                    />
                )
            }

            {deleteOpen && (
                <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
                    <div className="bg-white rounded-xl p-6 w-2/5">

                        <h2 className="text-lg font-semibold">
                            Delete Item
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Are you sure you want to delete
                            <span className="font-semibold capitalize">
                                {" "}
                                {selectedItem?.name}
                            </span>
                            ?
                        </p>
                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                onClick={() => setDeleteOpen(false)}
                                className="border rounded-lg px-4 py-2 cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={loading}
                                className="bg-red-500 text-white rounded-lg px-4 py-2 cursor-pointer"
                            >
                                {loading ? "Deleting..." : "Delete"}
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </div>
    )
}
