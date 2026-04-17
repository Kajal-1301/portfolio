import { assets } from "../assets/assets"
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from 'motion/react'

const About = () => {
  return (
    <div id='About' className='md:py-20 py-10'>
      <div className='w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-14'>

        <div className='flex flex-col items-center gap-4 md:mb-16 mb-10'>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}

            className='text-sm text-teal-700 font-bold px-4 py-1 bg-teal-50 rounded-3xl'>WHO I AM
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            viewport={{ once: true }}

            className='text-4xl sm:text-5xl font-bold text-slate-700 mb-6'>About
            <span className='text-teal-700'>Me </span>
          </motion.h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-26 gap-14'>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}

            className='order-1 space-y-6'>
            <p className="text-md lg:text-xl">I'm <span className='text-teal-700 font-semibold'>Kajal Kaushik</span>, a front-end developer who loves turning ideas into clean, responsive web experiences. I'm currently in the early stages of my journey — building real projects, learning every day, and growing fast.</p>
            <div className='w-20 h-1 bg-teal-700 rounded-2xl'></div>
            <div className="flex gap-4">
              <div className='h-20 w-1 bg-teal-700'></div>
              <p className="text-gray-800 text-md lg:text-lg ">I'm a beginner who takes learning seriously. Every project I build teaches me something new, and that's exactly how I like it.</p>
            </div>
            <p className="text-sm text-gray-700">Learning fast, building real projects, and growing with every line of code.</p>

            <div className="flex max-sm:flex-col flex-row gap-4 items-center">

              <p className="text-slate-600">Find me on </p>

              <a href="https://github.com/Kajal-1301" target="_blank" rel="noopener noreferrer"> <button className="flex items-center justify-center gap-2 bg-teal-700 px-4 py-1  rounded-3xl text-white hover:bg-teal-900"> <FaGithub className="text-white" /> Github </button> </a>

              <a href="https://linkedin.com/in/kajal-kaushik-327099305" target="_blank" rel="noopener noreferrer">  <button className="flex items-center justify-center gap-2 bg-teal-700 px-4 py-1  rounded-3xl text-white hover:bg-teal-900"> <FaLinkedin className="text-white" /> Linkedin </button> </a>

            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}          
          
            className="lg:w-110 w-90 mx-auto">
            <img className="w-full" src={assets.CodingImg} alt="" />
          </motion.div>

        </div>
      </div>

    </div>
  )
}

export default About