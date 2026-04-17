import { motion } from "motion/react"
import { projectData, assets } from '../assets/assets'

const Work = () => {
    return (
        <div id='Work' className='py-22'>
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10'>
                <div className='mb-8 text-center'>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        viewport={{ once: true }}

                        className='text-4xl sm:text-5xl font-bold text-slate-700 mb-6'>
                        My
                        <span className='text-teal-700'>Work</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        viewport={{ once: true }}

                        className='text-xl max-w-3xl mx-auto'>
                        Cutting-edge web applications built with modern technologies.
                    </motion.p>

                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    transition={{ staggerChildren: 0.3 }}
                    viewport={{ once: true }}

                    className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-md:px-10'>

                    {projectData.map((data, idx) => (

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.3 }}
                            viewport={{ once: true }}

                            key={idx} 
                            className='lg:p-6 p-4 bg-teal-50 border border-gray-400 sm:border-gray-300 rounded-xl text-center cursor-pointer  space-y-5 relative transition-all duration-300 hover:shadow-[4px_4px_0px_#0f766e] md:w-full mx-auto overflow-hidden'>

                            <div className='relative flex items-center justify-center shrink-0'>
                                <img src={data.image} className='w-full h-fit object-cover object-center rounded' alt="" />
                            </div>

                            <div className='p-4'>
                                <h3 className='text-2xl font-bold mb-2'>{data.title}</h3>
                                <p className='text-slate-900 text-sm leading-relaxed'>{data.description}</p>
                            </div>

                            <div className='flex flex-wrap gap-2 min-h-15'>
                                {data.tech.map((lang, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-gray-100 text-xs font-semibold rounded-full hover:bg-gray-300 h-fit">
                                        {lang}
                                    </span>
                                ))}
                            </div>
                            
                            <div className="flex gap-4 justify-center flex-col lg:flex-row">
                                <a href={data.liveWebsite} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-1 rounded-3xl bg-teal-700 text-white hover:bg-teal-900 transition font-semibold text-sm">View Project</a>

                                <a href={data.code} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-slate-50 px-4 py-1 border border-gray-300 rounded-3xl  font-semibold text-gray-700 hover:bg-gray-100 hover:border-gray-600 transition duration-300 md:text-sm ">View Code</a>
                            </div>

                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    )
}

export default Work