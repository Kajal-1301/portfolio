import { motion } from 'motion/react'

const Footer = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

            className='bg-teal-700 p-0 text-center w-full h-18 flex items-center justify-center'>
            <p className="text-sm text-white">
                © 2026 Kajal Kaushik. All rights reserved.
            </p>
        </motion.div>
    )
}

export default Footer