"use client";
import { BriefcaseBusiness, ChevronDown, EllipsisVertical, House, TextAlignEnd, Truck } from 'lucide-react'
import Image from 'next/image'
import { usePathname } from "next/navigation"
import Link from 'next/link';
import React from 'react'

export default function Sidebar() {
    const pathname = usePathname();
    const isServiceActive = pathname.startsWith("/admin/catalog/services");
    const isQuickActive = pathname.startsWith("/admin/catalog/products");

    const service = [
        { name: "laundry", slug: "laundry" },
        { name: "cleaning", slug: "cleaning" },
        { name: "electrician", slug: "electrician" },
    ];
    const quick = [
        { name: "grocery", slug: "grocery" },
        { name: "electronics", slug: "electronics" },
        { name: "beauty", slug: "beauty" },
    ];
    return (
        <div className='h-screen shadow-md flex flex-col justify-between items-center px-2 p-2 sticky top-0'>
            <div className='flex flex-col gap-4'>
                {/* logo */}
                <div className='flex justify-between items-center '>
                    <div className='flex justify-center items-center gap-2'>
                        <div className=''>
                            <Image src={"/brandlogo.png"} alt="logo" width={100} height={100} className='h-10 w-10 rounded-xl' />
                        </div>
                        <div className='flex flex-col leading-none'>
                            <h1 className='text-xl font-semibold'>Instants</h1>
                            <span className='text-sm font-light text-green-600'>Admin panal</span>
                        </div>
                    </div>
                    {/* <div>
                        <TextAlignEnd />
                    </div> */}
                </div>
                {/* dashboard */}
                <div className={`flex justify-start items-center gap-2 rounded-xl px-2 py-2 ${pathname.startsWith('/admin/dashboard') ? "bg-green-100":""}`}>
                    <House size="18" />
                    <Link href={`/admin/dashboard`} className="font-semibold text-sm">
                        Dashboard
                    </Link>
                </div>




                {/* catalog */}
                <div className='p-3'>
                    <h1 className='uppercase text-sm text-[#c4c4c4]'>Catalog</h1>
                    {/* service */}
                    <div className='border-t rounded-xl border-[#f2f2f2]'>
                        <div className={`flex gap-2 justify-between items-center mt-2 px-2 py-2 rounded-xl ${isServiceActive ? "bg-green-100 " : "bg-[#f2f2f2]"
                            }`}>
                            <div className='flex gap-2 justify-start items-center'>
                                <BriefcaseBusiness size="20" />
                                <h1 className='font-medium text-sm'>Service</h1>
                            </div>
                            <ChevronDown />
                        </div>
                        <div className="pl-4 py-2 relative">
                            {/* Vertical thread */}
                            {/* <div className="absolute left-2 top-0 h-[80%] w-px bg-gray-300"></div> */}

                            {service.map((item) => {
                                const isActive = pathname === `/admin/catalog/services/${item.slug}`;

                                return (
                                    <Link key={item.slug} href={`/admin/catalog/services/${item.slug}`} className={`capitalize text-sm block px-2 py-1 rounded-md ${isActive
                                        ? "font-semibold "
                                        : "text-[#a1a1a1]"
                                        }`}>
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                    {/* Quick store */}
                    <div>
                        <div className={`flex gap-2 justify-between items-center mt-2 px-2 py-2 rounded-xl ${isQuickActive ? "bg-blue-100" : "bg-[#f2f2f2]"
                            }`}>
                            <div className='flex gap-2'>

                                <Truck size="20" />
                                <h1 className='font-medium text-sm' >Quick Store</h1>
                            </div>
                            <ChevronDown />
                        </div>
                        <div className="pl-4 py-2 relative">
                            {/* Vertical thread */}
                            {/* <div className="absolute left-2 top-0 h-[80%] w-px bg-gray-300"></div> */}

                            {quick.map((item) => {
                                const isActive = pathname === `/catalog/products/${item.slug}`;

                                return (
                                    <Link
                                        key={item.slug}
                                        href={`/admin/catalog/products/${item.slug}`}
                                        className={`capitalize text-sm block px-2 py-1 rounded-md ${isActive
                                            ? "text-blue-600 font-semibold bg-blue-50"
                                            : "text-[#a1a1a1]"
                                            }`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
            {/* user profile */}
            <div className='bg-[#f2f2f2] rounded-full flex justify-between items-center gap-2 p-1 mb-3'>
                <img src="/image.png" alt="" className='rounded-full h-12 w-12' />
                <div className='leading-4 px-3'>
                    <h1 className='text-sm tracking-tight'>Admin User</h1>
                    <span className='text-sm font-light tracking-tight text-[#9c9c9c]'>admin@gmail.com</span>
                </div>
                {/* <EllipsisVertical size="24" color="#a6a09b" /> */}
            </div>
        </div>
    )
}
