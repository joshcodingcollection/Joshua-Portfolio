import './App.css';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Education from './components/Education.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 text-gray-800">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

// return (
//   <>
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
//     <h1 className="text-5xl font-bold text-indigo-600 mb-6">
//       Joshua's Portfolio
//     </h1>
//     <p className="text-lg text-blue-700">
//       Welcome! Tailwind is working ✅
//     </p>
//     <p className="text-lg text-gray-700">This should be gray</p>
//   </div>
//     <p className="read-the-docs">
//       Click on the Vite and React logos to learn more
//     </p>
//     <Home/>
//   </>
// )
