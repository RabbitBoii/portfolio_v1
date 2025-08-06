import React from 'react'
import { assets, serviceData } from '../../../assets/assets'
import Image from 'next/image'

function Services() {
    return (
        <div id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
            <h4 className='text-center mb-2 text-lg font-ovo'>Things i can do hehe </h4>
            <h2 className='text-center text-5xl font-ovo'>
                My Skillset
            </h2>

            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-ovo'>I am a frontend developer from IIT Roorkee, with 2 years of experience in development.
                I've had grown an interest for coding in my 3rd year of college when i started doing cp.
            </p>

            <div className='grid grid-cols-auto gap-6 my-10'>
                {serviceData.map(({ icon, title, description, link }, index) => (
                    <div key={index} className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black hover:bg-lightHover cursor-pointer hover:-translate-y-1 duration-500'>
                        <Image src={icon} alt={title} className='w-10' />
                        <h3 className='text-lg my-4 text-gray-700 font-outfit'>{title}</h3>
                        <p className='text-sm text-gray-600 font-outfit leading-5'>{description}</p>
                        <a href={link} className='flex items-center gap-2 font-outfit text-sm mt-5'>
                            Read more... <Image src={assets.right_arrow} alt='arrow' className='w-4' />
                        </a>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Services