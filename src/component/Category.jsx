import React from 'react';
import Image1 from '../assets/category/earphone.png';
import Image2 from '../assets/category/watch.png';
import Image3 from '../assets/category/macbook.png';
const Category = () => {
  return (
    <div className='py-8 dark:bg-gray-900 dark:text-white'>
      <div className='container mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='py-10 pl-5 bg-gradient-to-br from-black/90 to-black/70 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-gray-400'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-3'>
                  Earphone
                </p>
                <button className='bg-primary text-white font-semibold  py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image1}
              className='w-[320px] absolute bottom-0 right-0'
            />
          </div>

          <div className='py-10 pl-5 bg-gradient-to-br from-brand-yellow/90 to-brand-yellow/90 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-gray-400'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>
                  Gadget
                </p>
                <button className='bg-white text-brand-yellow font-semibold py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image2}
              className='w-[320px] absolute -right-18 lg:top-[40px]'
            />
          </div>

          <div className='col-span-2 py-10 pl-5 bg-gradient-to-br from-primary/90 to-primary/90 rounded-3xl relative h-[320px] flex items-end'>
            <div>
              <div className='mb-4 text-white'>
                <p className='mb-[2px] text-white'>Enjoy</p>
                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>
                  Laptop
                </p>
                <button className='bg-white text-primary font-semibold py-1 px-4 rounded-full'>
                  Browse
                </button>
              </div>
            </div>
            <img
              src={Image3}
              className='w-[320px] absolute right-4 lg:top-0'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
