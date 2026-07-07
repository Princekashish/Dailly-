import LaundryOverview from '@/components/laundryOverview'
import Laundryservice from '@/components/laundryservice'
import TopView from '@/components/TopView'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function page() {

    
    return (
        <div>
            <p className=' pl-3 flex text-sm justify-start items-center'>Service <ChevronRight size="15" /> <span className='font-semibold'>Laundry</span></p>
            <div className='mt-2'>
                <TopView title='Laundry' subtitle='Manage laundry categories, items and pricing' className=' font-semibold text-lg' />
            </div>
            <div className='p-3 flex justify-start gap-3'>
                <div className='w-[80%]'>
                    <Laundryservice />
                </div>
                <div className='w-[20%]'>
                    <LaundryOverview />
                </div>
            </div>
        </div>
    )
}
