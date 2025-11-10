import { motion } from 'framer-motion';

// const projects = [
//     {
//         title: 'Blockchain-Based Land Registration System',
//         desc: 'Secure land registry with ownership tracking and audit logs.',
//         tech: ['React', 'Django', 'Smart Contracts']
//     },
//     {
//         title: 'E-commerce Android App',
//         desc: 'Shopping app with cart, authentication, and Firebase backend.',
//         tech: ['Java', 'Firebase']
//     },
//     {
//         title: 'Data Engineering Pipeline',
//         desc: 'ETL pipeline and visualization for a Coursera capstone.',
//         tech: ['Python', 'Pandas', 'SQL']
//     },
//     {
//         title: 'Data Engineering Pipeline',
//         desc: 'ETL pipeline and visualization for a Coursera capstone.',
//         tech: ['Python', 'Pandas', 'SQL'],
//         link: "https://github.com/joshcodingcollection/Spacecraft-Invasion-game"
//     }
//     ]

const projects = [
    {
        title: 'Spacecraft Invasion Game',
        description: 'An arcade-style space shooter game built with Python’s Pygame library, featuring real-time collision detection and scoring.',
        tech: ['Python', 'Pygame'],
        link: 'https://github.com/joshcodingcollection/Spacecraft-Invasion-game',
    },
    {
        title: 'E-commerce Android App',
        description: 'A full-featured mobile shopping app with cart, authentication, and Firebase backend integration.',
        tech: ['Java', 'Firebase', 'Android Studio'],
        link: 'https://github.com/joshcodingcollection/ecommerce-app',
    },

    {
        title: 'Blockchain-Based Land Registration System',
        description: 'A secure and transparent land registration system using blockchain, React, and Django REST Framework.',
        tech: ['React', 'Django', 'Blockchain', 'Tailwind CSS'],
        link: 'https://github.com/joshcodingcollection/land-registry-blockchain',
    }
];

// bg-white/70
export default function Projects() {
    return (
        // <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        //     <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Featured Projects</h2>
        //     <div className="grid md:grid-cols-3 gap-6">
        //         {projects.map((p) => (
        //         <motion.article key={p.title} whileHover={{ scale: 1.03 }} className=" bg-gray-50 rounded-xl p-6 shadow-lg">
        //         <h3 className="text-xl font-semibold text-indigo-700 mb-3">{p.title}</h3>
        //         <p className="text-gray-600 mt-2">{p.desc}</p>

        //         <div className="mt-4 flex flex-wrap gap-2">
        //             {p.tech.map((t) => <span key={t} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">{t}</span>)}
        //         </div>

        //         <div className="mt-4">
        //             <a className="inline-block px-4 py-1 rounded-full border border-indigo-200 text-indigo-700 text-sm">View Project</a>
        //         </div>

        //         </motion.article>
        //         ))}
        //     </div>
        // </section>

        <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">
                Projects
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((p) => (
                <motion.div
                    key={p.title}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white shadow-lg rounded-xl p-6 border border-gray-100"
                >
                    <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                    {p.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{p.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((t) => (
                        <span
                        key={t}
                        className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                        >
                        {t}
                        </span>
                    ))}
                    </div>
                    <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-indigo-600 hover:underline"
                    >
                    View on GitHub →
                    </a>
                </motion.div>
                ))}
            </div>
        </section>
    )
}

