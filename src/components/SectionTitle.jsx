function SectionTitle({ text }) {
    return (
        <motion.h2
            className="text-3xl font-bold text-center text-indigo-600 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            >
            {text}
        </motion.h2>
    );
}