// FILE: src/components/Navbar.jsx
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'


export default function Navbar() {
const links = [
{ to: 'home', label: 'Home' },
{ to: 'about', label: 'About' },
{ to: 'education', label: 'Education' },
{ to: 'skills', label: 'Skills' },
{ to: 'projects', label: 'Projects' },
{ to: 'contact', label: 'Contact' },
]


return (
<motion.nav
initial={{ y: -50, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.6 }}
className="fixed w-full z-50 top-0 left-0 bg-white/60 backdrop-blur-md shadow-md"
>
<div className="max-w-6xl mx-auto flex items-center justify-between p-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">JTS</div>
<div>
<div className="text-sm font-semibold">Joshua T Sangar</div>
<div className="text-xs text-gray-600">Software Engineer · Data Enthusiast</div>
</div>
</div>

<ul className="hidden md:flex gap-6 items-center text-sm">
    {links.map((l) => (
        <motion.li
        key={l.to}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
        >
        <ScrollLink
            to={l.to}
            smooth={true}
            duration={600}
            spy={true}
            offset={-80} // offset for fixed navbar height
            activeClass="text-indigo-700 font-semibold"
            className="cursor-pointer transition-colors hover:text-indigo-700"
        >
            {l.label}
        </ScrollLink>
        </motion.li>
    ))}
    <li>
        <a
        href="/Joshua_Sangar_Resume.pdf"
        className="px-4 py-1 rounded-full border border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-sm"
        >
        Resume
        </a>
    </li>
</ul>

{/* <ul className="hidden md:flex gap-6 items-center text-sm">
{links.map((l) => (
<li key={l.to}>
    <ScrollLink
        to={l.to}
        smooth={true}
        duration={600}
        spy={true}
        offset={-80} // adjusts for navbar height
        activeClass="text-indigo-700 font-semibold"
        className="cursor-pointer transition-colors hover:text-indigo-700"
        >
        {l.label}
    </ScrollLink>
    <ScrollLink to={l.to} smooth={true} duration={600} className="cursor-pointer hover:text-indigo-700">{l.label}</ScrollLink>
</li>

))}
<li>
<a href="/Joshua_Sangar_Resume.pdf" className="px-4 py-1 rounded-full border border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-sm">Resume</a>
</li>
</ul> */}


<div className="md:hidden">{/* mobile placeholder optional */}</div>
</div>
</motion.nav>
)
}