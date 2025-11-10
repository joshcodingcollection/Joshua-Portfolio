import { motion } from 'framer-motion';

export default function Education() {
    // const edu = [
    //     { title: 'B.Sc. Information Technology', inst: 'BlueCrest University, Liberia' },
    //     { title: 'Data Engineering Certification', inst: 'Coursera' },
    //     { title: 'Structured Query Language (SQL)', inst: 'Coursera' },
    //     { title: 'NoSQL Databases (MongoDB)', inst: 'Coursera' },
    //     { title: 'Google IT Supports (In progress)', inst: 'Coursera' },
    //     { title: 'Python Crash Course', inst: 'Book Study' },
    // ];

    const edu = [
        { title: 'B.Sc. Information Technology', inst: 'BlueCrest University, Liberia' },
        { title: 'Data Engineering Certification', inst: 'Coursera', link: 'https://coursera.org/verify/' },
        { title: 'Structured Query Language (SQL)', inst: 'Coursera', link: 'https://coursera.org/verify/' },
        { title: 'NoSQL Databases (MongoDB)', inst: 'Coursera', link: 'https://coursera.org/verify/' },
        { title: 'Google IT Support (In progress)', inst: 'Coursera' },
        { title: 'Python Crash Course', inst: 'Book Study' },
];

    return (
        <section id="education" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-12">
            Education & Certifications
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
            {edu.map((e, index) => (
            <motion.div
                whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}
                key={e.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                // transition={{ delay: index * 0.2 }}
                // className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                className="bg-white shadow-lg rounded-xl p-6 border border-gray-100"
            >
                <h4 className="text-xl font-semibold text-indigo-600 mb-2">{e.title}</h4>
                {/* className="text-xl font-semibold text-indigo-600 mb-2"
                className="text-xl font-semibold text-indigo-600 mb-3" */}
                {e.link ? (
                    <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                        {e.inst}
                        </a>
                    ) : (
                        <span> {e.inst}</span>
                    )}
                
                {/* <p className="text-gray-600">{e.inst}</p> */}
            </motion.div>
            ))}
        </div>
        </section>
    );
}