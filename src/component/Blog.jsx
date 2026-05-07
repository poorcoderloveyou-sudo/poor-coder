import React from 'react'
import Header from './Header'
import Img1 from '../assets/blogs/blog-1.jpg';
import Img2 from '../assets/blogs/blog-2.jpg';
import Img3 from '../assets/blogs/blog-3.jpg';
const BlogData = [
    {
        id:1,
        title: "How to choose perfect smartwatch",
        subtitle: "Since you are working on a commerce-style site like your sections, developers often use this on headings or uppercase badges to make the text look more",
        published: "Jan 20, 2026 by Dilshad",
        image: Img1,
    },
    {
        id:2,
        title: "How to choose perfect gadget",
        subtitle: "Since you are working on a commerce-style site like your sections, developers often use this on headings or uppercase badges to make the text look more",
        published: "Jan 10, 2025 by Moewa",
        image: Img2,
    },
    {
        id:3,
        title: "How to choose perfect Vr headset",
        subtitle: "Since you are working on a commerce-style site like your sections, developers often use this on headings or uppercase badges to make the text look more",
        published: "Jan 21, 2023 by Haerk",
        image: Img3,
    },
]
const Blog = () => {
  return (
    <div className='my-12'>
      <div className='container mx-auto'>
        <Header title={"Recent New"} subtitle={"Explore our Blogs"}/>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-8 sm:gap-4 md:gap-7'>
            {
                BlogData.map((data)=>(
                    <div key={data.id} className='bg-white dark:bg-gray-900'>
                        <div className='overflow-hidden rounded-2xl mb-2'>
                            <img src={data.image}  className='w-full h-[220px] object-cover rounded-2xl hover:scale-105 duration-500'/>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-xs text-gray-500'>{data.published}</p>
                            <p className='font-bold line-clamp-1'>{data.title}</p>
                            <p className='line-clamp-2'>{data.subtitle}</p>
                        </div>
                    </div>
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default Blog
