import React from 'react'

const Title = ({ title, subtitle, subTitle, align }) => {
  const displaySubtitle = subtitle || subTitle;
  return (
    <div className={`flex flex-col justify-center items-center text-center ${align === "left" ? "md:items-start md:text-left" : ""}`}>
        <h1 className='font-semibold text-4xl md:text-[40px] text-gray-900'>{title}</h1>
        {displaySubtitle && <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-xl'>{displaySubtitle}</p>}
    </div>
  )
}

export default Title





// this is use for title and subtitle in the 