import React from 'react'
import backgroundimg from "../assets/images/0b73245cb21e4b18084fb81ddcb3ad4fb00878e3.png"
import google from "../assets/images/Link → googleplay.png.png"
import app from "../assets/images/Link → appstore.png.png"
import { BookingCard } from './BookingCard'

export const Section1 = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-10'>
                <div className='flex lg:flex-row flex-col items-center lg:h-181.5 justify-around' style={{ backgroundImage: `url(${backgroundimg})`,borderRadius:"20px", width: "95%", margin: "auto" }}>
                    <div className='lg:w-100 w-[95%] lg:py-0 py-5 flex flex-col gap-4 lg:gap-8 items-start lg:ml-50 '>
                        <button className='bg-[#FEFA17] py-3 px-5 rounded-3xl '>Luxury Travel Redefined</button>
                        <h1 className='lg:text-5xl text-3xl'>Your Passport to Global Glamour</h1>
                        <p>Personalized Travel Experiences Expert Destination Knowledge Exceptional Customer Service</p>

                        <div className='flex lg:flex-row flex-col items-center gap-3'>
                            <img src={google} alt="" />
                            <img src={app} alt="" />
                        </div>
                    </div>

                    <BookingCard/>
                </div>
            </section>
        </>
    )
}
