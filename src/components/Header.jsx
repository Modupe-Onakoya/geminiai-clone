
import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { GoogleGenerativeAI } from "@google/generative-ai";


const Header = () => {

    return (
        <div className=' flex-1 py-2 px-8 h-[100vh]'>
            <div className='flex justify-between'>
                <h1 className='text-lg'>Gemini</h1>
                <img src={assets.user_icon} alt="" className='w-10 h-10 rounded-full' />
            </div>
            <div className='px-[20%] pt-20 gap-20 flex flex-col h-full'>
                <div>
                    <h1 className='text-2xl'>
                        Hello, Dev
                    </h1>
                    <p className='text-4xl'>
                        How can i help you today
                    </p>
                </div>


                <div className='gap-2 flex'>
                    <div className='relative bg-gray-200 rounded-lg w-fit px-2 py-2 pb-20'>
                        <p className='w-[150px] text-sm '>
                            Suggest beautiful places to see on an upcoming road trip
                        </p>
                        <img src={assets.compass_icon} alt="" className='w-6 absolute bottom-3 right-3 ' />
                    </div>
                    <div className='relative bg-gray-200 rounded-lg w-fit px-2 py-2 pb-20'>
                        <p className='w-[150px] text-sm '>
                            Suggest beautiful places to see on an upcoming road trip
                        </p>
                        <img src={assets.bulb_icon} alt="" className='w-6 absolute bottom-3 right-3 ' />
                    </div>
                    <div className='relative bg-gray-200 rounded-lg w-fit px-2 py-2 pb-20'>
                        <p className='w-[150px] text-sm '>
                            Suggest beautiful places to see on an upcoming road trip
                        </p>
                        <img src={assets.message_icon} alt="" className='w-6 absolute bottom-3 right-3 ' />
                    </div>
                    <div className='relative bg-gray-200 rounded-lg w-fit px-2 py-2 pb-20'>
                        <p className='w-[150px] text-sm '>
                            Suggest beautiful places to see on an upcoming road trip
                        </p>
                        <img src={assets.code_icon} alt="" className='w-6 absolute bottom-3 right-3 ' />
                    </div>
                </div>



                <form action="" onSubmit={submitForm}>

                    <input type="text" placeholder='Enter text here ' className='w-full rounded-lg h-15 p-2 bg-gray-200 outline-none' value={username} onChange={update} />
                    <p className='text-[10px] text-center'>Gemini may display inaccurate info, including about people,so double check your response. Your Privacy Gemini and apps</p>

                    <button type='submit'> submit ooo</button>
                </form>
            </div>


        </div>
    )
}

export default Header