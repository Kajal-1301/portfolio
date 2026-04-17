import { HiOutlineMail } from "react-icons/hi";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { LuGithub } from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import toast from "react-hot-toast";
import { motion } from "motion/react"



const Contact = () => {

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "56046deb-66f2-44e1-ba70-e46e515e5bc8");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                toast.success('Thank you for reaching out! I’ll get back to you soon.')
                event.target.reset();
            } else {
                toast.error(data.message)
            }
        }
        catch (error) {
            toast.error(error.message)
        }

    }

    return (
        <div id='Contact' className='pt-8 pb-20 scroll-mt-16'>
            <div className='w-full max-w-7xl mx-auto px-8 sm:px-30 md:px-40 lg:px-10'>
                <div className='text-center mb-10'>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        viewport={{ once: true }}

                        className='text-4xl sm:text-5xl font-bold text-slate-700 mb-6'>
                        Get In <span className='text-teal-700'> Touch</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        viewport={{ once: true }}


                        className='text-xl max-w-3xl mx-auto'>
                        Have a project in mind or want to discuss potential opportunities?
                    </motion.p>

                </div>
                <div className='grid grid-cols-1 lg:grid-cols-2 lg:gap-30 gap-16'>
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        viewport={{ once: true }}

                        className='flex flex-col gap-10 p-6 order-1'>
                        <p className="leading-relaxed"> I'm currently <span className='text-teal-700 font-semibold'> open to opportunities </span> — whether it's a full-time role, freelance project, or just a conversation. My inbox is always open and I'd love to hear from you! </p>

                        <div className='flex flex-col gap-6'>

                            <div className="flex items-center gap-4 ">
                                <div className="p-3 bg-teal-700 rounded-2xl">
                                    <IoLocationOutline className="text-2xl text-white " />
                                </div>
                                <div>
                                    <p className="text-gray-700">Location</p>
                                    <p>Bhiwadi, Rajasthan, India</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-teal-700 rounded-2xl">
                                    <HiOutlineMail className="text-2xl text-white" />
                                </div>
                                <div>
                                    <p className="text-gray-700">Email</p>
                                    <p>kajalkaushik0114@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-teal-700 rounded-2xl">
                                    <IoCallOutline className="text-2xl text-white" />
                                </div>
                                <div>
                                    <p className="text-gray-700">Phone</p>
                                    <p>+91 9521800331</p>
                                </div>
                            </div>

                            <div className="space-y-5">
                                <p className="text-gray-700">Get In Touch</p>
                                <div className="flex gap-6">
                                    <a href="https://github.com/Kajal-1301" target="_blank" rel="noopener noreferrer" className="p-3 border border-gray-300 rounded-xl hover:bg-teal-700 transition duration-200 hover:text-white " >< LuGithub className="text-2xl" /></a>
                                    <a href="https://linkedin.com/in/kajal-kaushik-327099305" target="_blank" rel="noopener noreferrer" className="p-3 border border-gray-300 rounded-xl hover:bg-teal-700 transition duration-200 hover:text-white"> < FaLinkedinIn className="text-2xl " /></a>
                                </div>

                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        viewport={{ once: true }}

                        className=" space-y-2 lg:w-full">
                        <h2 className="text-3xl font-bold text-teal-700">Send me a message</h2>
                        <p className="text-gray-600">Fill out that form and I'll get back to you within 24 hours.</p>
                        <form className="space-y-3" onSubmit={onSubmit}>
                            {/* Name */}
                            <div>
                                <label className="block text-gray-900 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    name='name'
                                    className="w-full p-3 rounded-lg outline-none border border-gray-600 focus:shadow focus:shadow-teal-700 transition"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-gray-900 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    name='email'
                                    className="w-full p-3 rounded-lg outline-none border border-gray-600 focus:shadow focus:shadow-teal-700 transition"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-gray-900 mb-2">Your Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Write your message..."
                                    className="w-full p-3 rounded-lg outline-none border border-gray-600 focus:shadow focus:shadow-teal-700 transition resize-none"
                                ></textarea>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                className="w-full py-3 rounded-lg text-white font-semibold text-lg bg-teal-700 hover:bg-teal-900 transition duration-300"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Contact