import React from 'react'
import logo from "../assets/images/Clip path group (1).png"
import Dropdown from "./Dropdown"
import DropdownMoney from './DropdownMoney'
import sun from "../assets/images/light.svg.png"
import menu from "../assets/icons/menu.svg.png"
import MobileDrawer from './MobileDrawer'

const bars = [
    { id: 1, name: "Home" },
    { id: 2, name: "Tours" },
    { id: 3, name: "Destinations" },
    { id: 4, name: "Activities" },
    { id: 5, name: "Hotel" },
    { id: 6, name: "Rental" },
    { id: 7, name: "Tickets" },
    { id: 8, name: "Pages" },
    { id: 9, name: "Blog" },
]

export const Header = () => {
    return (
        <>
            <section className='max-w-370 m-auto '>
                <nav className='flex items-center justify-between py-3 lg:px-0 px-3'>
                    <div className='flex items-center gap-2'>
                        <img className='bg-yellow-300 border-r-0' src={logo} alt="" />
                        <h1 className='text-2xl font-bold'>Travila</h1>
                    </div>

                    <div className='lg:flex hidden items-center gap-2'>
                        {
                            bars.map((el) => (
                                <Dropdown key={el.id} el={el} />
                            ))
                        }
                        <h1>CONTACT</h1>
                    </div>

                    <div className='lg:flex hidden items-center gap-2'>
                        <DropdownMoney />

                        <img className='bg-[#F2F4F6] py-1 px-4 rounded-3xl' src={sun} alt="" />

                        <h1 className='border-[#bbbec1] border py-1 px-4 rounded-3xl'>Signin</h1>
                        <img className='bg-yellow-300 p-1' src={menu} alt="" />
                    </div>

                    <div className='lg:hidden block'>
                        <MobileDrawer>
                            <img className='bg-yellow-300 p-1 lg:hidden block' src={menu} alt="" />
                        </MobileDrawer>
                    </div>

                </nav>
            </section>
        </>
    )
}
