import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { assets } from '../../../assets/assets'

function Navbar() {

    const [scrolled, setScrolled] = useState(false)
    const sideMenuRef = useRef()
    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    useEffect(() => {
        window.addEventListener('scroll', () => {
            if (scrollY > 50) {
                setScrolled(true)
            }
            else {
                setScrolled(false)
            }
        })
    })


    return (
        <>
            {/* <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[80%]'>
                <Image src={assets.header_bg_color} alt='' className='w-full' />
            </div> */}

            <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 {/* ${scrolled ? "glass" : ""} }  `}>
                <a href="">
                    <Image src={assets.logoipsum2} alt='logo' className='w-28 cursor-pointer mr-14' />
                </a>

                <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${scrolled ? "" : "bg-white shadow-sm bg-opacity-50"} `}>
                    <li><a className='font-ovo' href="#top">Home</a></li>
                    <li><a className='font-ovo' href="#about">About me</a></li>
                    <li><a className='font-ovo' href="#services">Services</a></li>
                    <li><a className='font-ovo' href="#work">My Work</a></li>
                    <li><a className='font-ovo' href="#contact">Contact me</a></li>
                </ul>


                <div ref={sideMenuRef} className='flex items-center gap-4'>
                    <button>
                        <Image src={assets.moon_icon} alt='' className='w-6 cursor-pointer' />
                    </button>

                    <a className='hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-ovo' href="#contact">Contact <Image src={assets.arrow_icon} alt='contact me' className='w-3' /></a>

                    <button className='block md:hidden ml-3 cursor-pointer' onClick={openMenu}>
                        <Image src={assets.menu_black} alt='menu icon' className='w-6' />
                    </button>

                </div>

                {/* --- Mobile Menu --- */}

                <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500'>

                    <div className='absolute right-6 top-6' onClick={closeMenu}>
                        <Image src={assets.close_black} alt='close' className='w-5 cursor-pointer' />
                    </div>

                    <li><a className='font-ovo' onClick={closeMenu} href="#top">Home</a></li>
                    <li><a className='font-ovo' onClick={closeMenu} href="#about">About me</a></li>
                    <li><a className='font-ovo' onClick={closeMenu} href="#work">My Work</a></li>
                    <li><a className='font-ovo' onClick={closeMenu} href="#services">Services</a></li>
                    <li><a className='font-ovo' onClick={closeMenu} href="#contact">Contact me</a></li>
                </ul>



            </nav>
        </>)
}

export default Navbar