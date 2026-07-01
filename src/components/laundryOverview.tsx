import { BedSingle, EllipsisVertical, Pencil, Shirt, Trash2, TriangleAlert, UsersRound } from 'lucide-react';
import React from 'react'

export default function LaundryOverview() {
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
                                <BedSingle size="20" color="green"/>
                            </div>
                            <div>
                                <h1 className='text-sm '>Total Categories</h1>
                                <h1 className='font-semibold '>6</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-green-100 p-2 rounded-xl'>
                                <Pencil size="20"  color="green"/>
                            </div>
                            <div>
                                <h1 className='text-sm '>Total Items</h1>
                                <h1 className='font-semibold '>14</h1>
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
                                <h1 className='font-semibold '>6</h1>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex  justify-start items-center gap-2'>
                            <div className='bg-red-100 p-2 rounded-xl'>
                                <TriangleAlert  size="20" color="red"/>
                            </div>
                            <div>
                                <h1 className='text-sm '>Inactive Items</h1>
                                <h1 className='font-semibold '>0</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
