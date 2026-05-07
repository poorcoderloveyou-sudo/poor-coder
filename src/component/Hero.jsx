import React from "react";
import Image1 from "../assets/hero/headphone.png";
import Image2 from "../assets/category/vr.png";
import Image3 from "../assets/category/macbook.png";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Herodata = [
  { id: 1, img: Image1, subtitle: "Beats Solo", title: "Wireless", title2: "HEADPHONE", bg: "bg-[#f5f5f5]" },
  { id: 2, img: Image2, subtitle: "Beats Solo", title: "Wireless", title2: "VIRTUAL", bg: "bg-[#f0f0ff]" },
  { id: 3, img: Image3, subtitle: "Beats Solo", title: "Branded", title2: "LAPTOPS", bg: "bg-[#fff5f0]" },
];

const Hero = ({handleOrderPopup}) => {
  const [current, setCurrent] = React.useState(0);
  const [animate, setAnimate] = React.useState("");
  const dragStart = React.useRef(null);

  const changeSlide = (newIndex, direction) => {
    setAnimate(direction === "right" ? "animate-slideInRight" : "animate-slideInLeft");
    setTimeout(() => setAnimate(""), 500);
    setCurrent(newIndex);
  };

  const prevSlide = () => {
    const newIndex = (current - 1 + Herodata.length) % Herodata.length;
    changeSlide(newIndex, "left");
  };

  const nextSlide = () => {
    const newIndex = (current + 1) % Herodata.length;
    changeSlide(newIndex, "right");
  };

  const handleMouseDown = (e) => { dragStart.current = e.clientX; };
  const handleMouseUp = (e) => {
    if (dragStart.current === null) return;
    const diff = dragStart.current - e.clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    dragStart.current = null;
  };
  const handleTouchStart = (e) => { dragStart.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (dragStart.current === null) return;
    const diff = dragStart.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    dragStart.current = null;
  };

  React.useEffect(() => {
    const timer = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(timer);
  }, [current]);

  const data = Herodata[current];

  return (
    <div className="px-16 sm:px-0">
      <div className="container mx-auto">
        <div
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`${data.bg} dark:bg-gray-800 cursor-grab overflow-hidden rounded-xl relative min-h-[400px] duration-500 select-none`}
        >
          {/* Slide Content */}
          <div className={`${animate} flex items-center justify-between px-16 py-10 min-h-[400px]`}>
            
            {/* Text Section */}
            <div className="flex-1 z-10">
              <p
              data-aos="zoom-out"
              data-aos-duration="500"
              data-aos-one="true"
              className="text-5xl text-gray-500 dark:text-gray-400 mb-2 font-semibold uppercase tracking-widest">
                {data.subtitle}
              </p>
              <h1
              data-aos="zoom-out"
              data-aos-duration="600"
              data-aos-one="true"
              className="text-5xl font-bold text-gray-800 dark:text-white leading-tight">
                {data.title}
              </h1>
              <h1
              data-aos="zoom-out"
              data-aos-duration="700"
              data-aos-one="true"
              className="text-6xl sm:text-8xl font-black  text-black/[0.08] dark:text-white/[0.06] leading-none tracking-widest">
                {data.title2}
              </h1>
              <button
              data-aos="fade-up"
              data-aos-offset="0"
              data-aos-duration="500"
              data-aos-delay="300"
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-full text-sm font-semibold duration-200" onClick={handleOrderPopup}>
                Shop Now
              </button>
            </div>

            {/* Image Section */}
            <div
            data-aos="zoom-in"
            data-aos-duration="500"
            data-aos-one="true"
            className="flex-1 flex justify-center hidden sm:flex">
              <img
                src={data.img}
                alt={data.title}
                draggable="false"
                className="w-[320px] object-contain drop-shadow-[-8px_4px_10px_rgba(0,0,0,0.3)]"
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-3 pb-5">
            <button
              onClick={prevSlide}
              className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center duration-200"
            >
              <FaArrowLeft />
            </button>
            {Herodata.map((_, index) => (
              <button
                key={index}
                onClick={() => changeSlide(index, index > current ? "right" : "left")}
                className={`h-3 rounded-full transition-all duration-300 ${
                  current === index ? "bg-red-600 w-6" : "bg-gray-400 w-3"
                }`}
              />
            ))}
            <button
              onClick={nextSlide}
              className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center duration-200"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;