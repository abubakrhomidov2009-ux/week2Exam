import React from 'react';
import { MapPin, Calendar, Users, Search, HelpCircle, ChevronDown } from 'lucide-react';

export const BookingCard = () => {
  return (
    <div className="max-w-115.5 w-[95%] lg:w-full bg-white rounded-3xl p-5 sm:p-6 shadow-xl font-sans mx-auto">
      
      <div className="flex gap-1 mb-6 text-sm font-medium overflow-x-auto no-scrollbar whitespace-nowrap pb-1">
        <span className="bg-black text-white px-4 py-2 rounded-full cursor-default">Tours</span>
        {['Hotels', 'Tickets', 'Rental', 'Activities'].map(tab => (
          <span key={tab} className="text-gray-400 px-4 py-2 cursor-default">{tab}</span>
        ))}
      </div>

      <div className="bg-[#f5f5f7] rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-5 sm:gap-x-4 sm:gap-y-6 mb-6 text-sm font-bold text-gray-900">
        
        <div className="pb-4 border-b border-gray-200 sm:pb-0 sm:border-b-0">
          <label className="text-xs font-semibold text-gray-400 block mb-1">Location</label>
          <div className="flex items-center justify-between"><div className="flex gap-2"><MapPin className="w-4 h-4 text-gray-400" />New York, USA</div><ChevronDown className="w-4 h-4 text-gray-400" /></div>
        </div>
        
        <div className="pb-4 border-b border-gray-200 sm:pb-0 sm:border-b-0 sm:border-l sm:pl-4">
          <label className="text-xs font-semibold text-gray-400 block mb-1">Check In</label>
          <div className="flex items-center justify-between"><div className="flex gap-2"><Calendar className="w-4 h-4 text-gray-400" />02 January 2024</div><ChevronDown className="w-4 h-4 text-gray-400" /></div>
        </div>
        
        <div className="pb-4 border-b border-gray-200 sm:pb-0 sm:border-b-0 sm:border-t sm:pt-4">
          <label className="text-xs font-semibold text-gray-400 block mb-1">Check Out</label>
          <div className="flex items-center justify-between"><div className="flex gap-2"><Calendar className="w-4 h-4 text-gray-400" />02 January 2024</div><ChevronDown className="w-4 h-4 text-gray-400" /></div>
        </div>
        
        <div className="sm:border-t sm:border-l sm:pt-4 sm:pl-4">
          <label className="text-xs font-semibold text-gray-400 block mb-1">Guest</label>
          <div className="flex items-center justify-between"><div className="flex gap-2"><Users className="w-4 h-4 text-gray-400" />2 adults, 2 children</div><ChevronDown className="w-4 h-4 text-gray-400" /></div>
        </div>
        
      </div>

      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium cursor-default whitespace-nowrap">
          <Search className="w-4 h-4" /> Search
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-400 whitespace-nowrap">
          <HelpCircle className="w-3.5 h-3.5" /> Need some help?
        </div>
      </div>
    </div>
  );
};