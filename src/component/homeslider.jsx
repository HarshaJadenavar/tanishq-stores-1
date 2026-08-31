"use client";

import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";



import exchangeweb from '../assets/images/exchange-mob.jpg'
import exchangemob from '../assets/images/exchange-home.jpg'

import dxcbanner from "../assets/images/Banner/desk-dxc.webp";
import dxcbannerm from "../assets/images/Banner/mo-dxc.png";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function PlanSlider() {
  return (
    <div className="w-full ">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        speed={800}
        pagination={{ clickable: true }}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
         autoplay={{
          delay: 2000, // 3 seconds
          disableOnInteraction: false, // keeps autoplay after user swipe
        }}
        className="rounded-2xl overflow-hidden"
      >
        {/* PLAN 1 */}
        <SwiperSlide>
         <div className="flex flex-col items-center  justify-around w-[80%] max-md:w-full max-md:p-[15px] my-6 max-md:mt-[0] max-md:mb-0">
          <Link to="https://www.tanishq.co.in/exchange?lang=en_IN" target="_blank">
          <img src={exchangemob} alt="latest collection banner" className="max-md:!hidden w-full h-auto rounded-[25px] max-md:rounded-[10px] shadow-lg"/>
          <img src={exchangeweb} alt="latest collection banner" className="md:!hidden w-full h-auto rounded-[10px] shadow-lg"/>
          </Link>
        </div>
        </SwiperSlide>

        {/* PLAN 2 */}
        <SwiperSlide>
         <div className="flex flex-col items-center  justify-around w-[80%] max-md:w-full max-md:p-[15px] my-6 max-md:mt-[0] max-md:mb-0">
          <Link to="/dxc-stores" target="_blank">
          <img src={dxcbanner} alt="latest collection banner" className="max-md:!hidden w-full h-auto rounded-[25px] max-md:rounded-[10px] shadow-lg"/>
          <img src={dxcbannerm} alt="latest collection banner" className="md:!hidden w-full h-auto rounded-[10px] shadow-lg"/>
          </Link>
        </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}