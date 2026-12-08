import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-forest text-white/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3 text-sm">
        <div><p className="text-white font-bold text-lg mb-2">CodeLab</p><p>Learn programming, solve coding problems and track your progress.</p></div>
        <div className="flex flex-col gap-2"><Link to="/practice">Practice problems</Link><Link to="/dashboard">Student dashboard</Link><Link to="/register">Create an account</Link><Link to="/about">About CodeLab</Link><Link to="/contact">Contact us</Link></div>
        <p>&copy; 2026 CodeLab. Demo build.</p>
      </div>
    </footer>
  );
}
