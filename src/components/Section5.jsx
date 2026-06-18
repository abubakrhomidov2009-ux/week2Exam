import React from 'react'
import clock from "../assets/images/clock.svg.png"
import swap from "../assets/images/Image.png"
import img1 from "../assets/images/flight.png.png"
import img2 from "../assets/images/flight4.png.png"
import img3 from "../assets/images/flight2.png.png"
import img4 from "../assets/images/flight5.png.png"
import rhite from "../assets/icons/Vector (44).png"
import left from "../assets/icons/Vector (45).png"

const data = [
    { id: 1, pic: img1, from: "Denmark", to: "New York", price: "$288.15", },
    { id: 2, pic: img2, from: "Denmark", to: "New York", price: "$288.15", },
    { id: 3, pic: img3, from: "Denmark", to: "New York", price: "$288.15", },
    { id: 4, pic: img4, from: "Denmark", to: "New York", price: "$288.15", },
]

export const Section5 = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <div className='flex lg:flex-row flex-col lg:w-fit w-[90%] m-auto gap-5 lg:items-end lg:-center lg:gap-150'>
                    <div>
                        <h1 className='lg:text-5xl text-3xl font-bold'>Flight Offer Deals</h1>
                        <p className='text-[#8E8E8E]'>Competitive fares for your route-specific searches.</p>
                    </div>
                </div>

                <div className='mt-10 flex flex-wrap gap-10 justify-between'>
                    {data.length > 0 ? data.map((el) => (
                        <div className='flex lg:flex-row flex-col rounded-2xl border-[gray] border w-[95%] m-auto lg:w-169.75'>
                            <img className='rounded-2xl' src={el.pic} alt="" />

                            <div className='p-5 '>
                                <div className='flex items-end gap-5'>
                                    <div>
                                        <div className='flex items-center gap-2 text-[#737373] '><img src={clock} alt="" /> 09 Jun 2024</div>
                                        <h1 className='text-3xl font-bold'>{el.from}</h1>
                                    </div>
                                    <img className='mb-1.5' src={swap} alt="" />
                                    <div>
                                        <div className='flex items-center gap-2 text-[#737373] '><img src={clock} alt="" /> 16 Jun 2024</div>
                                        <h1 className='text-3xl font-bold'>{el.to}</h1>
                                    </div>
                                </div>

                                <div className='flex items-end gap-10 mt-10'>
                                    <div>
                                        <div className='flex items-center gap-2 text-[#737373] '>Business</div>
                                        <h1 className='text-3xl font-bold'>{el.price}</h1>
                                    </div>
                                    <h1 className='text-4xl text-[#bbbaba] mb-3'>|</h1>
                                    <div>
                                        <div className='flex items-center gap-2 text-[#737373] '>Business</div>
                                        <h1 className='text-3xl font-bold'>{el.price}</h1>
                                    </div>
                                </div>

                                <div className='mt-10 flex justify-between'>
                                    <h1 className='text-[#737373] text-2xl'>18 Seats left</h1>
                                    <button className='bg-[#F2F4F6] py-2 px-5 rounded-2xl'>Book Now</button>
                                </div>
                            </div>
                        </div>
                    )) : "Not Found"}
                </div>

                <div className='flex items-center gap-3 justify-center py-5'>
                    <img className='bg-[#E4E6E8] p-4 rounded-4xl' src={left} alt="" />
                    <img className='bg-[#E4E6E8] p-4 rounded-4xl' src={rhite} alt="" />
                </div>
            </section>
        </>
    )
}