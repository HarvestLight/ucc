import { useState } from "react";
import { AlertCircle , ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [alert, setAlert] = useState(false);

    const background = "https://res.cloudinary.com/dnywi8if2/image/upload/v1787110948/bg_login_dzxp7s.webp"
    const logo = "https://res.cloudinary.com/dnywi8if2/image/upload/v1787106210/logo_ucc_oscari.webp"

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setAlert(true)

        setTimeout(()=> {
            setAlert(false)
        }, 2000)
    };

    return (
        <main
        className="min-h-screen w-full flex items-center justify-center px-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
        >

        <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_60px_-20px_rgba(30,64,175,0.25)] px-8 py-10"
        >
            <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl">
                <img src={logo} alt="" />
            </div>
            <h1 className="mt-4 font-display font-bold text-2xl text-ucc-blue-700">
                Login
            </h1>
            <p className="mt-1 text-sm text-ucc-slate">
                Masuk untuk melanjutkan ke dashboard
            </p>
            </div>

            <AnimatePresence>
                {alert && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 8, marginBottom: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-50 border border-red-100">
                        <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-600 leading-snug">username / password salah</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className=" flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="username" className="text-sm font-medium text-ucc-blue-700">
                Username
                </label>
                <input
                id="username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleChange}
                placeholder="Masukkan username"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-white/70 text-sm text-ucc-slate placeholder:text-ucc-slate/50 focus:outline-none focus:ring-2 focus:ring-ucc-blue-400 transition-all duration-200"
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-sm font-medium text-ucc-blue-700">
                Password
                </label>
                <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Masukkan password"
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-white/70 text-sm text-ucc-slate placeholder:text-ucc-slate/50 focus:outline-none focus:ring-2 focus:ring-ucc-blue-400 transition-all duration-200"
                />
            </div>

            <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-3 w-full py-3 rounded-xl bg-ucc-blue-600 text-white font-semibold text-sm hover:bg-ucc-blue-700 transition-colors duration-300"
            >
                Masuk
            </motion.button>
            <a href="/"
                className="w-full flex justify-center items-end  gap-1 text-sm text-ucc-blue-600 underline"
            >
                <ArrowLeft size="16" />
                kembali
            </a>
            </form>
        </motion.div>
    </main>
  );
}