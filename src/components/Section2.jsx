import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import eiffle from "../assets/images/eiffel-tower.png.png";
import mac from "../assets/images/MachuPicchu.png.png";
import wall from "../assets/images/GreatWall.png.png";
import york from "../assets/images/StatueofLiberty.png.png"
import taj from "../assets/images/TajMahal.png.png"
import opra from "../assets/images/OperaHouse.png.png"
import coll from "../assets/images/Colosseum.png.png"
import grand from "../assets/images/GrandCanyon.png.png"

import 'swiper/css';

export const Section2 = () => {
  const destinations = [
    { name: 'Eiffel Tower', tours: '356 Tours' ,img:eiffle},
    { name: 'Machu Picchu', tours: '356 Tours' ,img:mac},
    { name: 'Great Wall', tours: '356 Tours' ,img:wall},
    { name: 'Statue of Liberty', tours: '356 Tours' ,img:york},
    { name: 'Taj Mahal', tours: '356 Tours' ,img:taj},
    { name: 'Opera House', tours: '356 Tours' ,img:opra},
    { name: 'Colosseum', tours: '356 Tours' ,img:coll},
    { name: 'Grand Canyon', tours: '356 Tours' ,img:grand},
  ];

  return (
    <section className="max-w-350 mx-auto mt-10 px-4 sm:px-8 relative select-none">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Popular Destinations</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Navigate the Globe with Confidence</p>
      </div>

      <div className="relative flex items-center px-2 sm:px-10">
        
        <button className="prev-btn absolute left-0 z-10 p-2 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-full shadow-md text-gray-700 hidden sm:block hover:bg-gray-50 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button className="next-btn absolute right-0 z-10 p-2 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-full shadow-md text-gray-700 hidden sm:block hover:bg-gray-50 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{ prevEl: '.prev-btn', nextEl: '.next-btn' }}
          spaceBetween={16}
          slidesPerView={2.3}
          breakpoints={{
            480: { slidesPerView: 3.3, spaceBetween: 16 },
            640: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 6, spaceBetween: 20 },
            1280: { slidesPerView: 7, spaceBetween: 24 },
          }}
          className="w-full"
        >
          {destinations.map((dest, index) => (
            <SwiperSlide key={index} className="text-center flex flex-col items-center">
              
              <div 
                className="w-full aspect-3/4 bg-linear-to-b from-blue-50 to-blue-100 mb-3 mx-auto overflow-hidden transition-transform duration-300 active:scale-95"
                style={{ borderRadius: '100px 100px 100px 100px / 140px 140px 140px 140px' }}
              >
                <img className="w-full aspect-3/4 bg-linear-to-b from-blue-50 to-blue-100 mb-3 mx-auto overflow-hidden transition-transform duration-300 active:scale-95" src={dest.img} alt="" />
              </div>

              <h3 className="font-bold text-xs sm:text-sm text-gray-900 truncate max-w-full px-1">{dest.name}</h3>
              <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{dest.tours}</p>
              
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};