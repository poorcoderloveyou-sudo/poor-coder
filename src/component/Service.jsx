import React from 'react'
// Added FaCarSide to the imports below
import { FaCheckCircle, FaHeadphonesAlt, FaCarSide } from 'react-icons/fa'
import { FaWallet } from 'react-icons/fa6'

const ServiceData = [
    {
        id: 1,
        icon: <FaCarSide className="text-4xl md:text-5xl text-primary" />,
        title: "Free Shipping", 
        description: "Free Shipping on All Order",
    },
    {
        id: 2,
        icon: <FaCheckCircle className="text-4xl md:text-5xl text-primary" />,
        title: "Safe Money", 
        description: "30 days Money Back",
    },
    {
        id: 3,
        icon: <FaWallet className="text-4xl md:text-5xl text-primary" />,
        title: "Secure payment", 
        description: "All payment Secure",
    },
    {
        id: 4,
        icon: <FaHeadphonesAlt className="text-4xl md:text-5xl text-primary" />,
        title: "Online Support 24/7", 
        description: "Technical Support 24/7",
    },
]

const Service = () => {
  return (
    <div className="py-14 md:py-20">
      <div className='container mx-auto'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8'>
            {ServiceData.map((data) => (
                <div key={data.id} className="flex flex-col items-start sm:flex-row gap-4">
                    {data.icon}
                    <div>
                        <h1 className="lg:text-xl font-bold">{data.title}</h1>
                        <h1 className="text-gray-400 text-sm">{data.description}</h1>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Service