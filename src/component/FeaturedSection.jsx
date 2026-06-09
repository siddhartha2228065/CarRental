import React, { useContext } from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const FeaturedSection = () => {
  const navigate = useNavigate()
  const { cars } = useContext(AppContext)

  return (
    <div className='flex flex-col items-center py-28 px-6 md:px-16 lg:px-24 xl:px-32'>
        <div>
          <Title title='Featured Vehicles' subTitle='Explore our selection of premium vehicle available for your next adventure' />
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 max-w-7xl w-full'>
          {
            cars.slice(0, 6).map((car)=> (
              <div key={car._id}>
                <CarCard car={car}/>
              </div>
            ))
          }
        </div>

        <button onClick={()=> {
          navigate('/cars'); scrollTo(0,0)
        }} 
        className='flex items-center justify-center gap-5 py-3 px-6 border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 rounded-lg mt-16 cursor-pointer font-semibold text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg group'>
        Explore all cars 
        <img src={assets.arrow_icon} alt="arrow" className="group-hover:translate-x-1 transition-transform duration-300" />
        </button>

    </div>
  )
}

export default FeaturedSection
