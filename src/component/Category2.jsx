import React from 'react';
import Image1 from '../assets/category/speaker.png';
import Image2 from '../assets/category/gaming.png';
import Image3 from '../assets/category/vr.png';
const Category = () => {
  return (
    <div className='py-8 dark:bg-gray-900 dark:text-white'>
      <div className='container mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='col-span-2 py-10 pl-5 bg-gradient-to-br from-gray-400/90 to-gray-100/70 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-white'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-3'>
                  Earphone
                </p>
                <button className='text-primary bg-white font-semibold py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image2}
              className='w-[250px] absolute bottom-10 right-4'
            />
          </div>

          <div className='py-10 pl-5 bg-gradient-to-br from-brand-green/90 to-brand-green/90 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-white'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>
                  VR
                </p>
                <button className='bg-white text-brand-green font-semibold py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image3}
              className='w-[220px] absolute right-4 bottom-12'
            />
          </div>

          <div className='py-10 pl-5 bg-gradient-to-br from-brand-blue/90 to-brand-blue/90 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-white'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>
                  Laptop
                </p>
                <button className='bg-white text-brand-blue font-semibold py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image1}
              className='w-[200px] absolute right-0 bottom-6'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
