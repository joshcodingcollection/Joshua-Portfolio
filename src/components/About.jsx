import { motion } from 'framer-motion';
import josh from '../assets/images/josh.jpg';

export default function About() {
    return (
        <section id="about" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
            About Me
            </h2>
            <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-1 flex justify-center">
                <img
                src={josh}
                alt="profile"
                className="w-48 h-48 rounded-full object-cover shadow-lg"
                />
            </div>
            <div className="md:col-span-2 text-gray-700 leading-relaxed">
                <p className="mb-4">
                I’m Joshua T Sangar, a software engineering student and aspiring
                data scientist. I love converting messy data into clear insights
                and building apps that solve real problems. My experience spans
                frontend development with React, backend work with Django, and
                data engineering with Python.
                </p>
                <p>
                Available for freelance projects in web development, data
                analysis, and automation. I value clarity, performance, and
                well-tested code.
                </p>
                <div className="mt-6">
                <a
                    href="/Joshua_Sangar_Resume.pdf"
                    // className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white"
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-400 text-white"
                >
                    Download CV
                </a>
                </div>
            </div>
            </div>
        </motion.div>
        </section>
    );
}
