import React from 'react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import Category from './component/Category';
import Category2 from './component/Category2';
import Service from './component/Service';
import Banner from './component/Banner';
import headerphone from './assets/hero/headphone.png';
import Products from './component/Products';
import Smart from './assets/category/smart.png';
import Blog from './component/Blog';
import Partner from './component/Partner';
import Footer from './component/Footer';
import Popup from './component/Popup';
import AOS from "aos";
import "aos/dist/aos.css";
const BannerData = {
    discount: "30% OFF",
    title: "Fine Smile",
    date: "14 Jan to 28 Jan",
    image: headerphone,
    title2: "Air Solo Bass",
    title3: "Winter Sale",
    title4: "Automatically and show the full service section. Are you planning to add any Framer Motion animations to these cards like you did in your portfolio?",
    bgColor: "#f42c37",
};
const BannerData2 = {
    discount: "30% OFF",
    title: "Happy Hours",
    date: "10 Jan to 28 Jan",
    image: Smart,
    title2: "Smart Solo",
    title3: "Winter Sale",
    title4: "Automatically and show the full service section. Are you planning to add any Framer Motion animations to these cards like you did in your portfolio?",
    bgColor: "#2dcc6f",
};
const App = () => {
  const [orderPopup,setOrderPopup] = React.useState(false);
  const handleOrderPopup = () => {
      setOrderPopup(!orderPopup);
  };
  React.useEffect(()=>{
    AOS.init(
      {
        duration: 2000,
        easing: "ease-in-sine",
        delay: 100,
        offset: 100,
      });
      AOS.refresh();
  },[]);
  return (
    <>
      <div className='bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden'>
        <Navbar handleOrderPopup={handleOrderPopup}/>
        <Hero handleOrderPopup={handleOrderPopup}/>
        <Category />
        <Category2 />
        <Service />
        <Banner data={BannerData}/>
        <Products />
        <Banner data={BannerData2}/>
        <Blog />
        <Partner />
        <Footer />
        <Popup orderPopup={orderPopup} handleOrderPopup={handleOrderPopup}/>
      </div>
    </>
  );
};

export default App;
