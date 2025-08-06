import Image from 'next/image'
import React from 'react'
import { assets } from '../../../assets/assets'

function Footer() {
    return (
        <div className='mt-20 font-outfit'>
            <div className='text-center'>
                <Image src={assets.logoipsum2} alt='logo' className='w-36 mx-auto mb-4' />

                <div className='w-max flex items-center gap-2 mx-auto'>
                    <Image src={assets.mail_icon} alt='' className='w-6 ' />
                    chetanatram313@gmail.com
                </div>
            </div>

            <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
                <p> © 2025 Chetan Atram. </p>
                <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
                    <li><a href="https://github.com/RabbitBoii" target='_blank'>Github</a></li>
                    <li><a href="https://www.linkedin.com/in/chetan-atram/" target='_blank'>LinkedIn</a></li>
                    <li><a href="https://github.com/RabbitBoii" target='_blank'>Instagram</a></li>
                </ul>
            </div>

        </div>
    )
}

export default Footer