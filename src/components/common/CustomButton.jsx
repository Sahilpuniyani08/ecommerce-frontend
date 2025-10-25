import React from 'react'

const CustomButton = ({ text, onClick }) => {
    return <div className="relative w-fit shrink-0">
        <div className='absolute -right-10 md:-right-11 rounded-full flex items-center justify-center -top-4 md:-top-2 size-14 text-[10px] font-semibold text-textPrimary bg-amber-500 text-center'  >
            <span><strike >Rs.0</strike>{" "}Free <br /> Return</span>
        </div>
        <button onClick={onClick} className='bg-textPrimary rounded-lg py-2 px-5 text-sm text-white '>{text}</button>
    </div>
}

export default CustomButton