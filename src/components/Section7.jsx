import React from 'react'
import love from "../assets/images/img-love.png.png"
import secur from "../assets/images/security.svg fill.png"
import rhite from "../assets/icons/Vector (44).png"
import suport from "../assets/images/support.svg.png"
import policy from "../assets/images/policy.svg.png"
import repu from "../assets/images/repu.svg.png"

export const Section7 = () => {
    return (
        <>
            <section className=' bg-[#FFF0EC] mt-15 py-10'>
                <div className='max-w-350 m-auto flex lg:flex-row flex-col-reverse lg:gap-0 gap-5 justify-between items-center'>
                    <img src={love} alt="" />

                    <div className='flex lg:w-fit w-[95%]  flex-col gap-10'>
                        <div>
                            <h1 className='lg:text-5xl text-4xl font-bold'>You will love us</h1>
                            <p className='text-[#737373]'>Because more than 268 other customers have loved us too</p>
                        </div>

                        <div>
                            <div className='flex lg:flex-row flex-col items-center gap-12'>
                                <div className='lg:w-90 flex items-start gap-3'>
                                    <img className='bg-[white] p-4 rounded-2xl' src={secur} alt="" />
                                    <div >
                                        <h1 className='text-3xl font-bold'>Security Assurance</h1>
                                        <p className='text-[#737373]'>Demonstrates commitment to user data security through encryption and secure payment practices</p>
                                        <p className='flex items-center gap-3'>Learn More <span><img src={rhite} alt="" /></span></p>
                                    </div>
                                </div>
                                <div className='lg:w-90 flex items-start gap-3'>
                                    <img className='bg-[white] p-4 rounded-2xl' src={suport} alt="" />
                                    <div >
                                        <h1 className='text-3xl font-bold'>Customer Support</h1>
                                        <p className='text-[#737373]'>Demonstrates commitment to user data security through encryption and secure payment practices</p>
                                        <p className='flex items-center gap-3'>Learn More <span><img src={rhite} alt="" /></span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='flex lg:flex-row flex-col items-center gap-9'>
                                <div className='lg:w-95 flex items-start gap-3'>
                                    <img className='bg-[white] p-4 rounded-2xl' src={policy} alt="" />
                                    <div >
                                        <h1 className='text-3xl font-bold'>Transparent Policies</h1>
                                        <p className='text-[#737373]'>Demonstrates commitment to user data security through encryption and secure payment practices</p>
                                        <p className='flex items-center gap-3'>Learn More <span><img src={rhite} alt="" /></span></p>
                                    </div>
                                </div>
                                <div className='lg:w-100 flex items-start gap-3'>
                                    <img className='bg-[white] p-4 rounded-2xl' src={repu} alt="" />
                                    <div >
                                        <h1 className='text-3xl font-bold'>Reputable Affiliations</h1>
                                        <p className='text-[#737373]'>Demonstrates commitment to user data security through encryption and secure payment practices</p>
                                        <p className='flex items-center gap-3'>Learn More <span><img src={rhite} alt="" /></span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
