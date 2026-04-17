import { FaArrowRight } from "react-icons/fa6"
import { navMenu, assets } from "../assets/assets"
import { useState } from "react"
import { SlMenu } from "react-icons/sl";
import { MdOutlineClose } from "react-icons/md";
import { motion } from "motion/react"

const Navbar = () => {

    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <>
            {sidebarOpen && (
                <div
                    className="fixed top-0 w-full z-60 bg-teal-700 h-80 md:hidden"
                    onClick={() => setSidebarOpen(false)} >

                    <div className="flex justify-end px-4 pt-4">
                        <MdOutlineClose
                            className="w-6 h-6 text-white cursor-pointer"
                            onClick={() => setSidebarOpen(false)}
                        />
                    </div>

                    <nav className="flex flex-col px-6 pb-6 mt-2">
                        {navMenu.map((link, idx) => (
                            <a
                                key={idx}
                                href={`#${link}`}
                                onClick={() => setSidebarOpen(false)}
                                className="text-white text-base font-medium py-3 border-b border-white/20 last:border-b-0 hover:text-white/70 transition duration-200"
                            >
                                {link}
                            </a>
                        ))}
                    </nav>
                </div >

            )}

            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay : 0.5 , ease: 'easeOut' }}
                viewport={{once : true}}

                className='fixed w-full py-4 z-50 backdrop-blur-3xl'>
                <div className={`px-4 sm:px-12 lg:px-24 xl:px-40`}>
                    <div className='flex justify-between items-center'>

                        {/* Logo */}
                        <div className='text-2xl font-bold'>
                            <h1 className="text-2xl font-bold tracking-widest flex items-center gap-1">
                                <span className="text-slate-500">&lt;</span>
                                <span className="text-teal-700">KK</span>
                                <span className="text-slate-500">/&gt;</span>
                            </h1>
                        </div>

                        {/* Menu */}
                        <div className={` bg-white hidden md:flex gap-6  lg:gap-8 px-6 py-2 lg:px-8 lg:py-3 border border-gray-300 rounded-full transition-all duration-300 z-50`} >

                            < MdOutlineClose
                                className='w-5 absolute top-4 right-4 md:hidden'
                                onClick={() => setSidebarOpen(false)} />

                            {navMenu.map((link, idx) => (
                                <a
                                    onClick={() => setSidebarOpen(false)}
                                    className="text-md font-medium text-gray-600 hover:text-gray-900 transition duration-200"
                                    href={`#${link}`} key={idx}>{link}
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">

                            <a
                                href="/Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-1 max-sm:text-sm md:px-6 md:py-2 lg:px-10 lg:py-3  rounded-full flex items-center gap-2 cursor-pointer bg-teal-700 text-white hover:bg-teal-900 transition duration-300">
                                Resume
                                <FaArrowRight />
                            </a>

                            < SlMenu onClick={() => setSidebarOpen(true)}
                                className='w-7 h-7 md:hidden cursor-pointer' />
                        </div>



                    </div>

                </div>

            </motion.div>
        </>
    )
}

export default Navbar