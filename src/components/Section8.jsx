import React from 'react'
import clip from "../assets/icons/Clip path group.png"
import img1 from "../assets/images/Link → popular.png.png"
import img2 from "../assets/images/Link → popular2.png.png"
import img3 from "../assets/images/Link → popular3.png.png"
import img4 from "../assets/images/Link → popular4.png.png"
import img5 from "../assets/images/Link → popular5.png.png"
import img6 from "../assets/images/Link → popular6.png.png"
import img7 from "../assets/images/Link → popular7.png.png"
import iconrith from "../assets/icons/Vector (40).png"


const data = [
    { id: 1, img: img1, name: "Venice", day: "356 Tours, 248 Activities" },
    { id: 2, img: img2, name: "Amsterdam", day: "356 Tours, 248 Activities" },
    { id: 3, img: img3, name: "Budapest", day: "356 Tours, 248 Activities" },
    { id: 4, img: img4, name: "Lisbon", day: "356 Tours, 248 Activities" },
    { id: 5, img: img5, name: "London", day: "356 Tours, 248 Activities" },
    { id: 6, img: img6, name: "Ottawa", day: "356 Tours, 248 Activities" },
    { id: 7, img: img7, name: "Paris", day: "356 Tours, 248 Activities" }
]

export const Section8 = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <div>
                    <div className='flex flex-col lg:w-fit w-[90%] m-auto gap-5 lg:items-center  lg:gap-10 mb-10'>
                        <div className='text-center'>
                            <h1 className='lg:text-5xl text-3xl font-bold'>Popular Destinations</h1>
                            <p className='text-[#8E8E8E]'>Favorite destinations based on customer reviews</p>
                        </div>
                        <div className='flex flex-wrap items-center  gap-3 lg:gap-3'>
                            <button className='flex items-center gap-2 bg-[#E4E6E8] py-1 px-4 rounded-2xl'>Categories <span><img src={clip} alt="" /></span></button>
                            <button className='flex items-center gap-2 bg-[#E4E6E8] py-1 px-4 rounded-2xl'>Duration <span><img src={clip} alt="" /></span></button>
                            <button className='flex items-center gap-2 bg-[#E4E6E8] py-1 px-4 rounded-2xl'>Review / Rating <span><img src={clip} alt="" /></span></button>
                            <button className='flex items-center gap-2 bg-[#E4E6E8] py-1 px-4 rounded-2xl'>Price range <span><img src={clip} alt="" /></span></button>
                        </div>
                    </div>

                    <div className='flex flex-wrap gap-5 lg:gap-10 '>
                        {data.length > 0 ? data.map((el) => (
                            <div className='border-2 m-auto lg:m-0 px-7 py-5 border-[#cacaca] rounded-2xl'>
                                <img className='rounded-2xl' src={el.img} alt="" />

                                <h1 className='text-2xl mt-8'>{el.name}</h1>

                                <div className='flex items-center justify-between'>
                                    <p className='text-[#737373]'>{el.day}</p>
                                    <img className='bg-[#E4E6E8] p-2 rounded-4xl cursor-pointer' src={iconrith} alt="" />
                                </div>
                            </div>
                        )) : "Not Found"}
                        <div className='bg-[#FEFA17] border-2 m-auto lg:m-0 w-80 px-7 py-5 border-none rounded-2xl'>
                            <h1 className='text-3xl'>Crafting Your Perfect Travel Experience</h1>

                            <div className='bg-[#000000] text-[white] py-4 px-4 rounded-2xl mt-7 flex items-center justify-between'>
                                <div>
                                    <h1>Browse</h1>
                                    <h1>All destinations</h1>
                                </div>
                                <img className='bg-[white] p-3 rounded-2xl cursor-pointer' src={iconrith} alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}
