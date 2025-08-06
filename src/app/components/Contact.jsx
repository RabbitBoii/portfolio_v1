import Image from 'next/image'
import React, { useState } from 'react'
import { assets } from '../../../assets/assets'

function Contact() {


    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "af35bbd5-352c-487c-b573-80dbbffa6c62");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    }

    return (
        <div id='contact' className='w-full px-[12%] py-10 scroll-mt-20 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto]'>
            <h4 className='text-center mb-2 text-lg font-ovo'>
                Wanna Connect with me ??? </h4>
            <h2 className='text-center text-5xl font-ovo'>
                Get in touch
            </h2>

            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-ovo'>If you're reading this, I'd love to hear from you! (on text or mail wherever you're comfortable😉)
                If you have any questions, comments or suggestions, please use the form below.
            </p>

            <form onSubmit={onSubmit} className='max-w-2xl mx-auto'>
                <div className='grid grid-cols-auto gap-6 mt-10 mb-8'>
                    <input type="text" placeholder='Enter your name' name='name' required className='font-outfit flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white' />
                    <input type="text" placeholder='Enter your email' name='email' required className='font-outfit flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white' />
                </div>
                <textarea rows='6' placeholder='Enter your message' name='message' required className='font-outfit w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6'></textarea>

                <button type='submit' className='font-outfit py-3 px-8 w-max flex items-center justify-between gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500' >
                    Submit now
                    <Image src={assets.right_arrow_white} className='w-4' alt='arrow' />
                </button>

                <p className='mt-4 font-outfit'>{result}</p>
            </form>




        </div>
    )
}

export default Contact