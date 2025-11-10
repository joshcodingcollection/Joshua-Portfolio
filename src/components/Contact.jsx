// FILE: src/components/Contact.jsx
import { motion } from 'framer-motion'


export default function Contact() {
return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">Contact</h2>
        <motion.form initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} name="contact" method="POST" data-netlify="true" className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/70 p-6 rounded-xl shadow">
        <input type="hidden" name="form-name" value="contact" />
        <input name="name" placeholder="Your name" className="p-3 rounded border" required />
        <input name="email" placeholder="Email" type="email" className="p-3 rounded border" required />
        <textarea name="message" placeholder="Message" rows="4" className="p-3 rounded border md:col-span-2" required></textarea>
        <button type="submit" className="md:col-span-2 px-6 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white">Send Message</button>
        </motion.form>
    </section>
)
}