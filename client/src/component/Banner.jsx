import React from 'react'
import assets from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col md:flex-row md:items-start items-center justify-between px-8 md:pl-14 pt-10 bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] max-w-6xl mx-3 md:mx-auto rounded-2xl overflow-hidden shadow-xl'>
        <div className='text-white mb-8 md:mb-0'>
            <h2 className='text-3xl md:text-4xl font-semibold leading-tight'>Do You Own a Luxury Car?</h2>
            <p className='mt-4 text-lg opacity-90'>Monetize your vehicle effortlessly by listing it on CarRental.</p>
            <p className='mt-3 max-w-md text-white/80 leading-relaxed'>We take care of insurance, driver verification and secure payment - so you can earn passive income, stress-free.</p>
            <button 
              onClick={() => { navigate('/owner'); scrollTo(0, 0); }}
              className='px-8 py-3 bg-white hover:bg-gray-100 hover:scale-105 transition-all duration-300 text-blue-600 font-semibold rounded-lg shadow-md hover:shadow-lg mt-6 cursor-pointer'
            >
                List your car
            </button>
        </div>
        <img src={assets.banner_car_image} alt="luxury car" className='max-h-56 md:max-h-64 mt-6 md:mt-0 drop-shadow-2xl'/>
        
    </div>
  )
}

export default Banner