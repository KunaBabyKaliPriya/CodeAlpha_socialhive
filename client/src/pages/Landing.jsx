import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-brand-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <header className="flex items-center justify-between px-6 py-4">
        <div className="font-bold text-xl bg-gradient-to-r from-brand-500 to-pink-500 bg-clip-text text-transparent">SocialHive</div>
        <div className="flex gap-3">
          <Link to="/login" className="btn-ghost">Login</Link>
          <Link to="/register" className="btn-primary">Sign up</Link>
        </div>
      </header>
      <section className="flex-1 grid place-items-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Where <span className="bg-gradient-to-r from-brand-500 to-pink-500 bg-clip-text text-transparent">ideas</span> meet community.
          </h1>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
            A modern social platform inspired by LinkedIn, Instagram, Threads & X.
            Built with the MERN stack for the CodeAlpha internship.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/register" className="btn-primary px-6 py-3 text-base">Get Started — Free</Link>
            <Link to="/login" className="btn-ghost px-6 py-3 text-base">I have an account</Link>
          </div>
        </motion.div>
      </section>
      <footer className="text-center text-xs text-slate-500 py-6">Built with ❤️ · MongoDB · Express · React · Node</footer>
    </div>
  );
}
