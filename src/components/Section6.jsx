import React from 'react'
import person1 from "../assets/images/support.png (1).png"
import img2 from "../assets/images/support2.png.png"
import plan from "../assets/images/1195b41f1a8f76b1f0664daf6e50bce5d93eaebc.png"
import rgite from "../assets/icons/Vector (44).png"
import tree from "../assets/images/2dfbc8981a287f60104998e0535df0c19a7bea5a.png"
import travle from "../assets/images/img-travel.png.png"

export const Section6 = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-15'>
                <div className='flex gap-5 lg:w-fit w-[95%] m-auto lg:flex-row flex-col items-end lg:ml-40'>
                    <div className='bg-[#A8BAF9] lg:w-60 font-bold py-9 px-10 flex flex-col gap-4 rounded-2xl'>
                        <h1 className='text-2xl'>24/7 Support</h1>
                        <p className='text-[13px]'>We are here to help, before,during, and even after your trip.</p>
                        <div className='flex lg:flex-col flex-row overflow-auto'>
                            <img src={person1} alt="" />
                            <img src={img2} alt="" />
                        </div>
                    </div>

                    <div className='flex flex-col gap-3'>
                        <div className='bg-[#D4F6C0] bg-cover rounded-2xl' style={{ backgroundImage: `url(${plan})`, height: "230px", width: "392px" }}>
                            <div className='ml-10 flex flex-col gap-3 items-start pt-10'>
                                <h1 className='text-2xl font-bold'>Best Price</h1>
                                <p className='lg:w-50'>Price match within 48 hours of order confirmation</p>
                                <button className='bg-[#FEFA17] flex items-center gap-3 py-3 px-8 rounded-2xl'>View <span><img src={rgite} alt="" /></span></button>
                            </div>
                        </div>
                        <div className='bg-[#A8E2EF] bg-cover rounded-2xl' style={{ backgroundImage: `url(${tree})`, height: "230px", width: "392px" }}>
                            <div className='ml-10 flex flex-col gap-3 items-start pt-10'>
                                <p className='lg:w-50'>Save your time</p>
                                <h1 className='text-2xl font-bold'>Explore, Book, Soar: Your Journey Awaits!</h1>
                                <button className='bg-[#FEFA17] flex items-center gap-3 py-3 px-8 rounded-2xl'>View <span><img src={rgite} alt="" /></span></button>
                            </div>
                        </div>
                    </div>

                    <div className='lg:block hidden'>
                        <img src={travle} alt="" />

                    </div>
                </div>
            </section>
        </>
    )
}
