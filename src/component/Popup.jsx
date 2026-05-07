import React from 'react';
import { IoMdCloseCircleOutline } from 'react-icons/io';

const Popup = ({ orderPopup, handleOrderPopup }) => {
  return (
    <>
      {orderPopup && (
        <div>
          <div className='h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm'>
            <div className='fixed w-[300px] top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-4 shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 rounded-md'>
              <div className='flex items-center justify-between'>
                <h1>Order Now</h1>
                <div>
                  <IoMdCloseCircleOutline
                    onClick={handleOrderPopup}
                    className='text-2xl cursor-pointer'
                  />
                </div>
              </div>
              <div className='text-center'>
                <input type="text" placeholder='Name' className='form-input' />
                <input type="email" placeholder='Email' className='form-input' />
                <input type="text" placeholder='Address' className='form-input' />
                <button className='bg-primary text-white font-semibold mt-4 cursor-pointer py-1 px-4 rounded-full'>
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
