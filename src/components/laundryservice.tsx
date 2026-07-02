"use client"
import { BedSingle, EllipsisVertical, Pencil, Shirt, Trash2, UsersRound } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import AdditemModal from './additemModal';
// import AddItemModal from './additemModal';

export default function Laundryservice() {
    const laundryService = {
        service: {
            id: "laundry",
            name: "Laundry",
            icon: "/laundry-icon.png",
            status: "active",
        },

        categories: [
            {
                id: "hotel-linen",
                name: "Hotel Linen",
                icon: <BedSingle />,
                description: "Hotel laundry items",
                status: "active",

                items: [
                    {
                        id: "item-1",
                        name: "Single Bedsheet",
                        image: "/laundry/single-bedsheet.png",
                        prices: {
                            normal: 20,
                            dryClean: 35,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-2",
                        name: "Double Bedsheet",
                        image: "/laundry/double-bedsheet.png",
                        prices: {
                            normal: 30,
                            dryClean: 65,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-3",
                        name: "Pillow Cover",
                        image: "/laundry/pillow-cover.png",
                        prices: {
                            normal: 10,
                            dryClean: 20,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-4",
                        name: "Bath Towel",
                        image: "/laundry/bath-towel.png",
                        prices: {
                            normal: 18,
                            dryClean: 45,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                ],
            },

            {
                id: "staff-clothes",
                name: "Staff Clothes",
                icon: <Shirt />,
                description: "Laundry for hotel staff",
                status: "active",

                items: [
                    {
                        id: "item-10",
                        name: "Shirt",
                        image: "/laundry/shirt.png",
                        prices: {
                            normal: 35,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-11",
                        name: "Pant",
                        image: "/laundry/pant.png",
                        prices: {
                            normal: 35,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-12",
                        name: "Apron",
                        image: "/laundry/apron.png",
                        prices: {
                            normal: 25,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                ],
            },

            {
                id: "guest-clothes",
                name: "Guest Clothes",
                icon: <UsersRound />,
                description: "Guest personal clothing",
                status: "active",

                items: [
                    {
                        id: "item-20",
                        name: "Shirt",
                        image: "/laundry/guest-shirt.png",
                        prices: {
                            normal: 60,
                            dryClean: 250,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-21",
                        name: "T-Shirt",
                        image: "/laundry/tshirt.png",
                        prices: {
                            normal: 60,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-22",
                        name: "Jeans",
                        image: "/laundry/jeans.png",
                        prices: {
                            normal: 80,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-23",
                        name: "Saree",
                        image: "/laundry/saree.png",
                        prices: {
                            normal: 240,
                            dryClean: null,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                    {
                        id: "item-24",
                        name: "Coat",
                        image: "/laundry/coat.png",
                        prices: {
                            normal: 310,
                            dryClean: 450,
                            iron: 70,
                            wash_iron: 100,
                        },
                        status: "active",
                    },
                ],
            },
        ],
    };
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleModal = () => {
        setIsModalOpen(!isModalOpen)
    }
    const handleCloseModal = () => {
        setIsModalOpen(false)
        console.log(isModalOpen);

    }

    return (
        <div className='flex flex-col gap-5 '>
            {
                laundryService.categories.map((items) => (
                    <div key={items.id} className='border border-[#f2f2f2] rounded-xl py-4 shadow bg-white' >
                        <div className='flex justify-between items-center px-3'>
                            <div className='flex justify-start items-center gap-2'>
                                <div className='bg-green-100 p-2 rounded-xl'>
                                    {items.icon}
                                </div>
                                <div className='flex flex-col'>
                                    <h1 className='text-sm font-semibold'>{items.name}</h1>
                                    <span className='text-sm text-[#a1a1a1] tracking-tight'>{items.description}</span>
                                </div>
                            </div>

                            <div className='flex justify-center items-center gap-3 '>
                                <div className='bg-green-100 rounded-3xl border border-green-500 px-5 py-1'>
                                    <h1 className='capitalize text-sm font-semibold text-green-600'>{items.status}</h1>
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
                                    {items.items.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="  border-gray-100  "
                                        >

                                            <td className="px-4 text-sm  border-b py-1 border-gray-100  font-medium">
                                                {item.name}
                                            </td>

                                            <td className="px-4 text-sm border-b py-1 border-gray-100 ">
                                                {item.prices.normal}
                                            </td>

                                            <td className="px-4 text-sm border-b py-1 border-gray-100 ">
                                                {item.prices.dryClean
                                                    ? `${item.prices.dryClean}`
                                                    : "-"}
                                            </td>
                                            <td className="px-4 text-sm  border-b py-1 border-gray-100 ">
                                                {item.prices.iron
                                                    ? `${item.prices.iron}`
                                                    : "-"}
                                            </td>
                                            <td className="px-4 text-sm  border-b py-1 border-gray-100 ">
                                                {item.prices.wash_iron
                                                    ? `${item.prices.wash_iron}`
                                                    : "-"}
                                            </td>

                                            <td className="px-4  text-center border-b py-1 border-gray-100 ">
                                                <button className="text-green-600 hover:underline mr-3">
                                                    <Pencil size="17" />
                                                </button>

                                                <button className="text-red-500 hover:underline">
                                                    <Trash2 size="17" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))
            }

            {
                isModalOpen && (
                    <div>
                        <AdditemModal
                            isOpen={isModalOpen}
                            onClose={handleCloseModal}
                        // categories={categoryOptions}
                        // defaultCategoryId={activeCategoryId}
                        // onSave={handleSaveItem}
                        />
                    </div>
                )
            }
        </div>
    )
}
