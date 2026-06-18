import React from 'react';

export const Section4 = () => {
  const stats = [
    { number: '168k', label: 'Happy Customers' },
    { number: '+45k', label: 'Destinations' },
    { number: '+49', label: 'Hotel Brands' },
    { number: '+26k', label: 'Campsites' },
  ];

  return (
    <section className="max-w-250 mt-10 w-full bg-black text-white rounded-3xl py-8 px-6 sm:py-10 m-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0 text-center items-center">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-center relative w-full">
            
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight mb-1 sm:mb-2">
                {stat.number}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-gray-400 uppercase tracking-wider">
                {stat.label}
              </span>
            </div>

            {index < stats.length - 1 && (
              <div className="hidden md:block absolute right-0 h-10 w-px bg-gray-800" />
            )}
            
          </div>
        ))}
      </div>
    </section>
  );
};