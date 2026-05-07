import React from 'react'

const Productcard = ({data}) => {
  return (
    <div className='mb-10'>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 place-items-center'>
        {data.map((data)=>(
            <div
            data-aos="fade-up"
            data-aos-delay={data.aosDelay}
            className='group' key={data.id}>
                <div className='relative'>
                    <img src={data.img} className='h-[220px] w-[360px] object-cover rounded-md' />
                    <div className='absolute inset-0 flex justify-center items-center 
                        opacity-0 group-hover:opacity-100 
                        backdrop-blur-0 group-hover:backdrop-blur-sm 
                        transition-all duration-300'>
                       <button className='bg-primary font-bold text-white py-2 px-6 rounded-full'>Add to cart</button>
                    </div>
                </div>
                <div className='leading-7'>
                    <h2 className='font-semibold'>{data.title}</h2>
                    <h2 className='font-bold'>${data.price}</h2>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Productcard
