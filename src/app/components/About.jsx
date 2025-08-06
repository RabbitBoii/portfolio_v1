import React from 'react'
import Image from 'next/image'
import { assets, infoList, toolsData } from '../../../assets/assets'
function About() {
    return (
        <div className='w-full px-[12%] py-10 scroll-mt-20' id='about'>

            <h4 className='text-center mb-2 text-lg font-ovo'>Introduction</h4>
            <h2 className='text-center text-5xl font-ovo'>
                About me
            </h2>

            <div className='flex w-full flex-col lg:flex-row items-center gap-20 my-20'>

                <div className='w-64 sm:w-80 rounded-3xl max-w-none'>
                    <Image src={assets.hehehe} className='w-full rounded-3xl' alt='meee' />
                </div>

                <div className='flex-1'>
                    <p className='mb-10 max-w-2xl font-ovo'>A frontend developer with over 2 years of experience with frontend technologies like React, NextJS, Tailwindcss.
                        Also proficient in CP and DSA and problem solving. A keen learner and dedicted to grow more.</p>

                    <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                        {infoList.map(({ icon, iconDark, title, description }, index) => (
                            <li key={index} className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-lightHover hover:-translate-y-3 hover:shadow-black duration-500'>
                                <Image src={icon} alt={title} className='w-7 mt-3' />
                                <h3 className='my-4 font-semibold text-gray-700 font-outfit'>{title}</h3>
                                <p className='text-gray-600 text-sm font-outfit'>{description}</p>
                            </li>
                        ))}
                    </ul>
                    <h4 className='font-ovo my-6 text-gray-700 '>
                        Tools I use
                    </h4>
                    <ul className='flex items-center gap-3 sm:gap-5'>
                        {toolsData.map((tools, index) => (
                            <li key={index} className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:bg-lightHover hover:-translate-y-3 duration-500'>
                                <Image src={tools} alt='tool' className='w-5 sm:w-7' />
                            </li>
                        ))}
                    </ul>

                </div>
            </div>
        </div>
    )
}

export default About