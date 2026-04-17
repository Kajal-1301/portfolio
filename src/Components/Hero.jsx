
import { FaArrowRight } from 'react-icons/fa6'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Hero = () => {
    return (
        <div id='Home' className='min-h-screen flex items-center justify-center pt-16'>
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-24 lg:py-20 py-10'>
                <div className='grid grid-cols-1 lg:grid-cols-[60%_40%] items-center gap-10 lg:gap-0'>
                    <div className='text-center lg:text-left space-y-8 order-2 lg:order-1 '>
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            viewport={{ once: true }}

                            className='inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-sm font-medium px-4 py-1.5 rounded-full '>
                            <span className='w-2 h-2 bg-teal-600 rounded-full animate-pulse'></span>
                            Available for opportunities
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            viewport={{ once: true }}

                            className='text-2xl font-bold text-zinc-600'>Hey, This is
                        </motion.h2>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.8 }}
                            viewport={{ once: true }}

                            className='text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold'>
                            <span className='text-teal-700'>Kajal</span> Kaushik
                        </motion.h1>

                        <motion.h4
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.9 }}
                            viewport={{ once: true }}

                            className='text-3xl lg:text-4xl xl:text-5xl font-semibold'>Front-end <span className='text-teal-700'>Developer </span>
                        </motion.h4>

                        <motion.p
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1 }}
                            viewport={{ once: true }}

                            className='text-zinc-600 text-lg lg:max-w-xl'>I build clean, responsive, and user-friendly web interfaces. Passionate about turning ideas into beautiful digital experiences.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 1.1 }}
                            viewport={{ once: true }}

                            className='flex flex-col md:flex-row items-center justify-center lg:justify-start lg:mx-0 gap-4  '>

                            <a
                                href="#Work"
                                className='flex items-center gap-2 bg-black text-white rounded-full px-6 lg:px-10 py-2 lg:py-3 hover:text-black border border-gray-400 hover:bg-white transition duration-300 font-semibold lg:whitespace-nowrap'>
                                View My Work
                                <FaArrowRight />
                            </a>

                            <a
                                href="#Contact"
                                className='flex items-center gap-2 border font-semibold border-gray-400 rounded-full px-6 lg:px-10 py-2 lg:py-3 hover:bg-black hover:text-white transition duration-300 lg:whitespace-nowrap' >
                                Contact Me
                                <FaArrowRight />
                            </a>

                        </motion.div>
                    </div>

                    {/* Image */}

                    <div className='flex justify-center order-1 lg:order-2'>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            viewport={{ once: true }}

                            className='relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 floating'>
                            <div className='absolute inset-0 rounded-full overflow-hidden border-4 border-slate-600/30 glow'>
                                <img className='w-full h-full object-cover' src={assets.ProfileImg} alt="Profile" />
                            </div>

                        </motion.div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Hero