import { motion } from 'motion/react'
import { skillsData } from '../assets/assets'

const Skills = () => {
    return (
        <div id='Skills' className='md:py-20 py-10'>
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10'>
                <div className='text-center mb-16'>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        viewport={{ once: true }}

                        className='text-4xl sm:text-5xl font-bold text-slate-700 mb-6'>My
                        <span className='text-teal-700'>Skills </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        viewport={{ once: true }}

                        className='text-xl max-w-3xl mx-auto mb-6'>Mastering the tools that power modern web experiences.

                    </motion.p>

                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    transition={{ staggerChildren: 0.3 }}
                    viewport={{ once: true }}

                    className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 px-4 max-md:px-10' >

                    {skillsData.map((data, idx) => (

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.3 }}
                            viewport={{ once: true }}

                            key={idx} className='p-6 bg-teal-50 border border-gray-400 sm:border-gray-300 rounded-xl text-center cursor-pointer  space-y-6 relative transition-all duration-300 hover:shadow-[4px_4px_0px_#0f766e] hover:scale-102 w-full mx-auto py-8'>

                            {/* Icon */}
                            <div className='w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-gray-300 bg-teal-50'>
                                <data.icon className='w-8 h-8 text-teal-800' />
                            </div>

                            {/* Title */}
                            <h2 className='text-2xl text-slate-700 font-bold'>{data.title}</h2>

                            {/* Description */}
                            <p className='text-md text-zinc-500 '>{data.description}</p>

                            {/* Slill name and logo */}
                            <div className='flex justify-center items-center gap-10 lg:gap-12'>
                                {data.skills.map((skill, idx) => (
                                    <div key={idx} className='flex flex-col items-center gap-2 lg:gap-4'>
                                        <img className='w-10 h-10 lg:w-12 lg:h-12 hover:scale-103' src={skill.icon} alt={skill.name} />
                                        <span className='text-sm lg:text-md text-zinc-600 font-medium'>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>

        </div>
    )
}

export default Skills