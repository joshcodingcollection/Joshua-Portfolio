// FILE: src/components/Footer.jsx

export default function Footer() {
    return (
        <footer className="mt-12 py-8 bg-transparent">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Joshua Sangar · Built with React & Tailwind
        </div>
        </footer>
    )
}