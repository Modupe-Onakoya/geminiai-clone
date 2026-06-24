import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleNav = () => {
        setIsOpen(!isOpen)
        console.log(isOpen)
    }

    return (
        <div className={`h-[100vh]  w-[3%] bg-gray-300 py-8 transition-transform duration-300 ${isOpen ? "w-[8%]" : "w-[3%]"} `}>
            {/* <img src={assets.gallery_icon} alt="" onClick={toggleNav} /> */}
            <div className={`flex flex-col h-full  justify-between ${isOpen ? "px-2" : "px-1"} `} >
                <div className='space-y-10 ' >

                    <img src={assets.menu_icon} alt="" className='w-3' onClick={toggleNav} />


                    <div className=' flex gap-2  rounded-lg p-1 items-center bg-gray-300'>
                        <img src={assets.plus_icon} alt="" className='w-3 h-3' />
                        {isOpen ? <span className='text-[12px]'>Home</span> : null}
                    </div>

                    {isOpen ? <p className=''> recent</p> : null}
                </div>
                <div className='space-y-5'>
                    <div className=' flex gap-2 items-center'>
                        <img src={assets.question_icon} alt="" className='w-3 h-3' />
                        {isOpen ? <span className='text-[12px]'>Help</span> : null}

                    </div>
                    <div className=' flex gap-2 items-center'>
                        <img src={assets.history_icon} alt="" className='w-3 h-3' />
                        {isOpen ? <span className='text-[12px]'>Activity</span> : null}

                    </div>
                    <div className=' flex gap-2 items-center'>
                        <img src={assets.setting_icon} alt="" className='w-3 h-3' />
                        {isOpen ? <span className='text-[12px]'>settings</span> : null}

                    </div>

                </div>

            </div>
        </div >
    )
}

export default Sidebar