import React from 'react'
import { sofa } from '../../assets/images/index'
import { useNavigate } from 'react-router-dom'
const HeroSection = () => {
  const navigate = useNavigate()
  return (
    <section id='hero-section'>
      <div className='absolute top-0 -z-10 inset-x-0 h-[60vh] sm:h-[80vh] bg-accentPrimary' />
      <p className="absolute top-[9%] md:top-14 font-playfair -z-10 right-0   translate-x-20 md:translate-x-14  text-[#F5F9FC]/40 text-[5rem] md:text-[12rem] font-semibold tracking-normal">
        Furniqlo
      </p>
      <p className="hidden md:block absolute top-[9%] md:top-564 font-playfair -z-10 left-0   -translate-x-20 md:-translate-x-14  text-[#F5F9FC]/40 text-[5rem] md:text-[12rem] font-semibold tracking-normal">
        qlo
      </p>


      <div className=' w-full  pt-28 md:pt-20  grid md:grid-cols-2 grid-cols-1  '>
        {/* Left Content */}
        <div className='flex flex-col gap-5 px-5 md:px-0 '>
          <h1 className='text-textPrimary md:w-[70%] text-4xl md:text-4xl  font-playfair tracking-wide font-semibold' >
            Elevate Your Space With Our Furniture
          </h1>
          <p className='text-sm font-medium text-textPrimary md:w-[55%]'>Discover luxurious, high-quality furniture crafted for comfort and style</p>
          <div className="flex flex-col md:flex-row w-full md:items-center justify-start gap-5 md:gap-14 ">

            <div className="relative w-fit shrink-0">
              <div className='absolute -right-10 md:-right-11 rounded-full flex items-center justify-center -top-4 md:-top-2 size-14 text-[10px] font-semibold text-textPrimary bg-amber-500 text-center'  >
                <span><strike >Rs.0</strike>{" "}Free <br /> Return</span>
              </div>
              <button onClick={() => navigate("/shop")} className='bg-textPrimary rounded-lg py-2 px-5 text-sm text-white '> Shop Now </button>
            </div>

            <p className='text-sm font-medium text-textPrimary'>Free Shipping on Order Rs.5000+</p>
          </div>
        </div>
        {/* right image */}
        <div className=' relative overflow-hidden -top-8 md:-top-0 w-full  '>
          <img className='drop-shadow-xl  mx-auto w-[80vw] md:w-[80vw] object-contain  ' src={sofa} alt="sofa-img" />
        </div>
      </div>


    </section>
  )
}

export default HeroSection