// ---------------- Page Components ----------------
function Home() {
return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-indigo-600">Joshua Sangar</span>
        </motion.h1>
        <p className="text-lg text-gray-700 mb-6">Turning data into insight. Building tech that matters.</p>
        <div className="flex gap-4">
            <a href="/projects" className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700">View My Work</a>
            <a href="/contact" className="border border-indigo-600 px-6 py-2 rounded-full hover:bg-indigo-50">Hire Me</a>
        </div>
    </section>
    );
}