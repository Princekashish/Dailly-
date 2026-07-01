import Image from 'next/image';
import React from 'react'

export default function Allservice() {
    const view = [
        "All Serives", "Servie Bookings", "Quick Delivery Products"
    ]

    const onDemandServices = [
        {
            id: 1,
            title: "Electrician",
            description: "Electrical repairs, installation & maintenance",
            image: "/electrician.webp",
            icon: "/logo.jpg",
            totalServices: 24,
            activeBookings: 12,
            rating: 4.7,
            buttonColor: "green",
        },
        {
            id: 2,
            title: "Cleaning",
            description: "Home, office & deep cleaning services",
            image: "/cleaning.avif",
            icon: "/celanign.jpg",
            totalServices: 18,
            activeBookings: 15,
            rating: 4.8,
            buttonColor: "blue",
        },
        {
            id: 3,
            title: "Laundry",
            description: "Wash, iron, dry clean & fold services",
            image: "/laundry-pic.jpg",
            icon: "/laundry-img.jpg",
            totalServices: 20,
            activeBookings: 8,
            rating: 4.6,
            buttonColor: "green",
        },

    ];

    const quickDeliveryProducts = [
        {
            id: 1,
            title: "Grocery",
            description: "Daily essentials & more",
            image: "/groceryimage.jpg",
            icon: "/grocryicon.jpg",
            totalProducts: 1245,
            activeOrders: 856,
            rating: 4.6,
            buttonColor: "green",
        },
        {
            id: 2,
            title: "Beauty",
            description: "Beauty & personal care products",
            image: "/beautyimage.jpg",
            icon: "/Beautyicon.jpg",
            totalProducts: 832,
            activeOrders: 624,
            rating: 4.7,
            buttonColor: "red",
        },
        {
            id: 3,
            title: "Electronics",
            description: "Mobiles, accessories & gadgets",
            image: "/mobileimage.jpg",
            icon: "/electroincicon.jpg",
            totalProducts: 612,
            activeOrders: 432,
            rating: 4.5,
            buttonColor: "blue",
        },
        {
            id: 4,
            title: "Home & Kitchen",
            description: "Kitchen, home & appliances",
            image: "/bottle.jpg",
            icon: "/applanceicon.jpg",
            totalProducts: 578,
            activeOrders: 385,
            rating: 4.4,
            buttonColor: "orange",
        },
    ];

    const catalog = [
        {
            id: 1,
            section: "On-Demand Services",
            type: "service",
            subtitle: "Professional services at your doorstep",
            button: "Manage Services",
            items: onDemandServices,
        },
        {
            id: 2,
            section: "Quick Delivery (10-15 min)",
            type: "product",
            subtitle: "Instant delivery of everyday essentials",
            button: "Manage Products",
            items: quickDeliveryProducts,
        },
    ];
    return (
        <div>
            <div className="flex mt-6 gap-3 border-b border-[#e0e0e0]">
                {
                    view.map((items, i) => (
                        <h1 key={i} className={`text-sm p-2 ${i === 0 ? "border-b " : ""}`}>{items}</h1>
                    ))
                }
            </div>
            <div className='mt-6 space-y-4'>
                {
                    catalog.map((items, i) => (
                        <div key={i} className='border border-[#e4e4e4] rounded-2xl px-2 py-2'>
                            <div className='flex justify-between items-center px-3'>
                                <div className='leading-4'>
                                    <h1 className='font-medium text-lg'>{items.section}</h1>
                                    <span className='text-sm text-[#adadad]'>{items.subtitle}</span>
                                </div>
                                <button className='text-sm border-green-600 border px-2 py-2 font-semibold rounded-xl text-green-600'>{items.button}</button>
                            </div>
                            <div className='flex gap-5 p-3'>
                                {
                                    items.items.map((service, i) => (
                                        <div
                                            key={i}
                                            className="relative overflow-hidden border border-[#f2f2f2] shadow rounded-2xl px-2 py-3 w-2/5"
                                        >
                                            {/* Background Image */}
                                            <div className="absolute top-2 right-2 z-0">
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                    className="h-28 w-28 object-contain "
                                                />
                                            </div>

                                            {/* Card Content */}
                                            <div className="relative z-10">
                                                <div className="flex items-start gap-2">
                                                    <Image
                                                        src={service.icon}
                                                        alt={service.title}
                                                        width={48}
                                                        height={48}
                                                        className="h-12 w-12 object-contain"
                                                    />

                                                    <div className="leading-4">
                                                        <h1 className="font-medium">{service.title}</h1>

                                                        <span className="block text-sm text-[#8a8a8a] leading-4 w-2/3">
                                                            {service.description}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="bg-black/10 w-fit rounded-2xl px-2 py-1 mt-3">
                                                    <span className="text-sm">
                                                        {"totalServices" in service
                                                            ? service.totalServices
                                                            : service.totalProducts}{" "}
                                                        {items.type}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between mt-5">
                                                    <div>
                                                        <h1 className="text-xs text-[#999]">
                                                            {"activeBookings" in service
                                                                ? "Active Bookings"
                                                                : "Active Orders"}
                                                        </h1>

                                                        <span className="text-sm">
                                                            {"activeBookings" in service
                                                                ? service.activeBookings
                                                                : service.activeOrders}
                                                        </span>
                                                    </div>

                                                    <div>
                                                        <h1 className="text-xs text-[#999]">Rating</h1>
                                                        <span className="text-sm">{service.rating} ⭐</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
