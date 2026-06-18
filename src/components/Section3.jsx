import React from 'react';
import { Star, Heart, Clock, Users, Grid } from 'lucide-react';
import img1 from "../assets/images/journey2.png.png"
import img2 from "../assets/images/journey3.png.png"
import img3 from "../assets/images/journey4.png.png"

export const Section3 = () => {
  const tours = [
    {
      badge: 'Top Rated',
      badgeBg: 'bg-[#FFF8EC] text-[#FFB236]',
      title: 'California Sunset/Twilight Boat Cruise',
      duration: '2 days 3 nights',
      guests: '4-6 guest',
      price: '$48.25',
      img:img1
    },
    {
      badge: 'Best Sale',
      badgeBg: 'bg-[#E8F7EE] text-[#00AA45]',
      title: 'NYC: Food Tastings and Culture Tour',
      duration: '3 days 3 nights',
      guests: '4-6 guest',
      price: '$17.32',
      img:img2
    },
    {
      badge: '25% Off',
      badgeBg: 'bg-[#FFF0F0] text-[#FF4D4D]',
      title: 'Grand Canyon Horseshoe Bend 2 days',
      duration: '7 days 6 nights',
      guests: '4-6 guest',
      price: '$15.63',
      img:img3
    },
    {
      badge: 'Top Rated',
      badgeBg: 'bg-[#FFF8EC] text-[#FFB236]',
      title: 'California Sunset/Twilight Boat Cruise',
      duration: '2 days 3 nights',
      guests: '4-6 guest',
      price: '$48.25',
      img:img1
    },
    {
      badge: 'Best Sale',
      badgeBg: 'bg-[#E8F7EE] text-[#00AA45]',
      title: 'NYC: Food Tastings and Culture Tour',
      duration: '3 days 3 nights',
      guests: '4-6 guest',
      price: '$17.32',
      img:img2
    },
    {
      badge: '25% Off',
      badgeBg: 'bg-[#FFF0F0] text-[#FF4D4D]',
      title: 'Grand Canyon Horseshoe Bend 2 days',
      duration: '7 days 6 nights',
      guests: '4-6 guest',
      price: '$15.63',
      img:img3
    },
  ];

  return (
    <section className="max-w-350 mx-auto mt-16 px-4 font-sans select-none">
      
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Recommended For You</h2>
        <p className="text-gray-400 text-sm">The best booking platform you can trust</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {tours.map((tour, index) => (
          <div key={index} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col relative group">
            
            <div className="relative w-full aspect-4/3 bg-blue-50">
              <img src={tour.img} className="w-full h-full object-cover" alt="" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${tour.badgeBg}`}>
                  {tour.badge}
                </span>
                <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-700  transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
                <Star className="w-3 h-3 fill-[#FFB236] text-[#FFB236]" />
                <span className="text-xs font-bold text-gray-900">4.96</span>
                <span className="text-[10px] text-gray-400 font-medium">(672 reviews)</span>
              </div>
            </div>

            <div className="p-5 flex flex-col grow bg-white rounded-t-3xl -mt-4 relative z-10 shadow-[0_-8px_20px_rgba(0,0,0,0.02)]">
              <h3 className="font-bold text-base text-gray-900 mb-3 line-clamp-2  cursor-pointer">
                {tour.title}
              </h3>

              <div className="flex items-center gap-4 text-xs font-medium text-gray-400 mb-6">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>{tour.guests}</span>
                </div>
              </div>

              <div className="mt-auto flex justify-between items-center pt-2 border-t border-gray-50">
                <div>
                  <span className="text-lg font-extrabold text-gray-900">{tour.price}</span>
                  <span className="text-xs text-gray-400 font-medium"> / person</span>
                </div>
                <button className="bg-[#F5F5F7] text-gray-900 font-bold text-xs px-4 py-2.5 rounded-full">
                  Book Now
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      <div className="flex justify-center mb-10">
        <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold shadow-md ">
          <Grid className="w-4 h-4" />
          <span>Load More Tours</span>
        </button>
      </div>

    </section>
  );
};