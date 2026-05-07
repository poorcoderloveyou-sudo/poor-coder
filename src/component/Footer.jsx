import React from 'react';
import { FaMobileAlt } from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow } from 'react-icons/fa6';
const FooterLink = [
  {
    id: 1,
    name: 'Home',
    link: '/#',
  },
  {
    id: 2,
    name: 'Shop',
    link: '/#',
  },
  {
    id: 3,
    name: 'About',
    link: '/#',
  },
  {
    id: 4,
    name: 'Blogs',
    link: '/#',
  },
];
const Footer = () => {
  return (
    <div className='dark:bg-gray-950'>
      <div className='container mx-auto'>
        <div className='grid grid-cols-3 pb-20 pt-5'>
          <div className='py-8 px-4'>
            <a
              href='#'
              className='text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl'
            >
              Eshop
            </a>
            <p className='text-gray-600 dark:text-white/70 lg:pr-24 pt-3'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore
              aut ducimus quaerat iste impedit ab sapiente aliquid autem, eaque
              nihil qui quod excepturi necessitatibus.
            </p>
            <p className='text-gray-500 mt-5'>
              Made with ❤️ by poor coding Journey
            </p>
            <a
              href='3'
              className='inline-block bg-primary text-white font-semibold py-2 px-5 mt-4 rounded-full'
            >
              Visit our youtube channel
            </a>
          </div>
          <div className='col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10'>
            <div>
              <h1 className='text-xl font-bold sm:text-left mb-3'>
                Important Links
              </h1>
              <ul className='space-y-3'>
                {FooterLink.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className='text-gray-600 hover:text-black duration-300 dark:hover:text-white'
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h1 className='text-xl font-bold sm:text-left mb-3'>
                Quick Links
              </h1>
              <ul className='space-y-3'>
                {FooterLink.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className='text-gray-600 hover:text-black duration-300 dark:hover:text-white'
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className='py-8 px-4 col-span-2 sm:col-auto'>
              <h1 className='text-xl font-bold sm:text-left mb-3'>Address</h1>
              <div>
                <div className='flex items-center gap-3'>
                  <FaLocationArrow />
                  <p>Noida, Uttar Pradesh</p>
                </div>
                <div className='flex items-center gap-3 mt-6'>
                  <FaMobileAlt />
                  <p>+91 1223434540</p>
                </div>
                <div className='flex items-center gap-3 mt-6'>
                  <a href='#'>
                    <FaInstagram className='text-3xl hover:text-primary duration-300' />
                  </a>
                  <a href='#'>
                    <FaFacebook className='text-3xl hover:text-primary duration-300' />
                  </a>
                  <a href='#'>
                    <FaLinkedin className='text-3xl hover:text-primary duration-300' />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
