"use client"
import { LaundryCategory, LaundryItems } from '@/utils/types';
import axios from 'axios';
import { BedSingle, EllipsisVertical, Pencil, Shirt, Trash2, TriangleAlert, UsersRound } from 'lucide-react';
import React, { useEffect, useState } from 'react'

export default function LaundryOverview() {
    const [laundryCategory, setLaundryCategory] = useState<LaundryCategory[]>([])
    const [laundryItems, setLaundryItems] = useState<LaundryItems[]>([])
    

    useEffect(() => {
        const laundryService = async () => {
            const request = await axios.get(`http://localhost:4000/api/v1/laundary/categories`)

            setLaundryCategory(request.data.data);

        }

        const laundryItems = async () => {
            const request = await axios.get(`http://localhost:4000/api/v1/laundary/items`)
            setLaundryItems(request.data.data)

        }

        laundryItems()
        laundryService();
    }, [])







    return (
        <div className='flex flex-col gap-5 border  rounded-xl p-3  py-4 border-gray-200 bg-white'>
            <div className=''>
                <div>
                    <h1 className='text-lg font-semibold'>Laundry Overview</h1>
                </div>
                <div className='flex flex-col gap-3 mt-4'>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-green-100 p-2 rounded-xl'>
                                <BedSingle size="20" color="green" />
                            </div>
                            <div>
                                <h1 className='text-sm '>Total Categories</h1>
                                <h1 className='font-semibold '>{laundryCategory.length}</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-green-100 p-2 rounded-xl'>
                                <Pencil size="20" color="green" />
                            </div>
                            <div>
                                <h1 className='text-sm '>Total Items</h1>
                                <h1 className='font-semibold '>{laundryItems.length}</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-green-100 p-2 rounded-xl'>
                                <Pencil size="20" color="green" />
                            </div>
                            <div>
                                <h1 className='text-sm '>Active Items</h1>
                                <h1 className='font-semibold '>{laundryItems.filter((items) => items.isActive === true).length}</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-red-100 p-2 rounded-xl'>
                                <TriangleAlert size="20" color="red" />
                            </div>
                            <div>
                                <h1 className='text-sm '>Inactive Items</h1>
                                <h1 className='font-semibold '>{laundryItems.filter((items) => items.isActive === false).length}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
