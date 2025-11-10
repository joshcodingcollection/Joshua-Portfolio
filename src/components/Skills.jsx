import { motion } from 'framer-motion';

export default function Skills() {
    const skills = {
        Languages: ['Python', 'C++', 'Java', 'JavaScript', 'HTML', 'CSS'],
        Frameworks: ['React (ES6+)', 'Node.js', 'Tailwind CSS','Django & Django REST Framework',],
        Databases: ['SQL & NoSQL (Data Modeling)','MySQL', 'PostgreSQL', 'MongoDB'],
        Tools: ['Git','RESTful API Development','GitHub','Data Analysis & Visualization', 'VS Code', 'Figma', 'Postman'],
    };

    return (
        <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
            Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
            <motion.div
                key={category}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="bg-gray-50 p-6 rounded-xl shadow-sm p-6 border border-gray-100"
                //className="bg-white shadow-lg rounded-xl p-6 border border-gray-100"
            >
                <h3 className="text-xl font-semibold text-indigo-600 mb-2">{category}</h3>
                <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                    <li
                    key={skill}
                    // className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
                    className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                    >
                    {skill}
                    </li>
                ))}
                </ul>
            </motion.div>
            ))}
        </div>
        </section>
    );
}