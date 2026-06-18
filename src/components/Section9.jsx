import React from 'react'
import { Play, LayoutGrid } from 'lucide-react'
import vid1 from "../assets/images/video.png.png"
import vid2 from "../assets/images/video2.png.png"
import vid3 from "../assets/images/video3.png.png"
import vid4 from "../assets/images/video4.png.png"
import vid5 from "../assets/images/video5.png.png"

export const Section9 = () => {
  return (
    <>
      <section className='mt-15 bg-[#000000] py-16 px-4 md:px-8'>
        <div className='max-w-350 m-auto text-[white]'>
          
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <span className="inline-block bg-[#FFE600] text-black text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
              Video Gallery
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Journey to the Most Beautiful Places on Earth
            </h1>
          </div>

          <div className="w-full flex flex-col md:flex-row gap-6">
            
            <div className="w-full md:w-1/3 flex">
              <div className="relative group overflow-hidden rounded-3xl w-full min-h-95 md:min-h-116 flex items-center justify-center">
                <img src={vid1} alt="" />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 cursor-pointer">
                    <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/3 flex flex-col gap-6">
              <div className="relative group overflow-hidden rounded-3xl h-55  flex items-center justify-center">
                <img className='rounded-2xl' src={vid2} alt="" />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 cursor-pointer">
                    <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-3xl h-75  flex items-center justify-center">
                <img className='rounded-2xl' src={vid3} alt="" />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 cursor-pointer">
                    <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/3 flex flex-col gap-6">
              <div className="relative group overflow-hidden rounded-3xl h-65 flex items-center justify-center">
                <img src={vid4} alt="" />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 cursor-pointer">
                    <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-3xl h-65 flex items-center justify-center">
                <img src={vid5} alt="" />
                
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 cursor-pointer">
                    <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          <div className="text-center mt-12 md:mt-16">
            <button className="inline-flex items-center gap-2 bg-[#FFE600] text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-[#ebd400] transition-colors shadow-md cursor-pointer">
              <LayoutGrid className="w-4 h-4" />
              Load More Tours
            </button>
          </div>

        </div>
      </section>
    </>
  )
}