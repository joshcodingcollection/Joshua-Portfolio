import { motion } from 'framer-motion';
import joshua from '../assets/images/josh4.jpg';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            >
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500">
                Joshua T Sangar
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-700">
                Turning data into insight. Building beautiful, usable tech for
                people and businesses.
            </p>

            <div className="mt-8 flex gap-4">
                <a
                id="project"
                href="#projects"
                className="inline-block px-5 py-2 rounded-full bg-white/90 shadow hover:scale-105 transition"
                >
                View Projects
                </a>
                <a
                href="#contact"
                className="inline-block px-5 py-2 rounded-full border border-transparent bg-gradient-to-r from-indigo-500 to-pink-400 text-white shadow hover:translate-y-0.5 transition"
                >
                Hire Me
                </a>
            </div>
            </motion.div>

            <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
            >
            <div className="w-72 h-72 rounded-2xl bg-white/70 backdrop-blur-md shadow-2xl flex items-center justify-center">
                <img src={joshua} alt="profile1" className="w-64 h-64 object-cover rounded-xl"/>
            </div>
            </motion.div>
        </div>
        </section>
    );
}
