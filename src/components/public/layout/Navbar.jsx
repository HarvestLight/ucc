import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks } from "@/constants/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NavLink, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [logoHover, setLogoHover] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Deteksi PC/laptop asli: punya mouse (pointer halus) DAN mendukung hover.
  // HP & tablet (touchscreen) selalu gagal cek ini walau layarnya lebar,
  // jadi animasi expand logo cuma jalan di perangkat yang benar-benar pakai mouse.
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsPointerDevice(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const logoExpanded = isPointerDevice && !shouldReduceMotion && logoHover;

  // Tutup mobile menu & dropdown otomatis saat pindah halaman
  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const toggleDropdown = (label) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/75 backdrop-blur-xl border-b border-ucc-blue-50 shadow-[0_8px_30px_-15px_rgba(30,136,229,0.25)]"
          : "bg-white/40 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-3.5">
        <Link
          to="/"
          className="relative flex items-center gap-2.5 shrink-0 group"
          onMouseEnter={() => setLogoHover(true)}
          onMouseLeave={() => setLogoHover(false)}
          onFocus={() => setLogoHover(true)}
          onBlur={() => setLogoHover(false)}
        >
          <motion.img
            whileHover={shouldReduceMotion ? undefined : { rotate: -8, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            src="https://res.cloudinary.com/dnywi8if2/image/upload/v1787106210/logo_ucc_oscari.webp"
            alt="Logo UCC"
            className="w-9 h-9"
          />

          {/* Placeholder: menjaga lebar <a> tetap konsisten sesuai "UCC",
              supaya menu lain di navbar tidak pernah ikut bergeser saat expand. */}
          <span className="invisible font-display font-extrabold text-lg tracking-tight whitespace-nowrap">
            UCC
          </span>

          {/* Teks yang benar-benar animasi expand, diposisikan absolute
              di atas placeholder sehingga tidak memengaruhi layout flex di sekitarnya. */}
          <motion.span
            initial={false}
            animate={{ width: logoExpanded ? 210 : 40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-11 top-1/2 -translate-y-1/2 h-6 overflow-hidden pointer-events-none"
          >
            <span
              className={`absolute inset-0 flex items-center whitespace-nowrap font-display font-extrabold text-ucc-blue-700 text-lg tracking-tight transition-opacity duration-150 ${
                logoExpanded ? "opacity-0" : "opacity-100"
              }`}
            >
              UCC
            </span>
              <span
                className={`absolute inset-0 flex items-center whitespace-nowrap font-display font-extrabold text-ucc-blue-700 text-[15px] tracking-normal transition-opacity duration-300 ${
                  logoExpanded ? "opacity-100 delay-150" : "opacity-0"
                }`}
              >
                <span className="opacity-100">U</span>
                <span className="opacity-60">maha</span>
                {" "}
                <span className="opacity-100">C</span>
                <span className="opacity-60">oders</span>
                {" "}
                <span className="opacity-100">C</span>
                <span className="opacity-60">ommunity</span>
            </span>
          </motion.span>
        </Link>

        {/* navbar desktop */}
        <ul
          className="hidden lg:flex items-center gap-7 font-body text-sm font-medium text-ucc-slate"
          onMouseLeave={() => setHovered(null)}
        >
          {navLinks.map((link) => {
            const isDropdown = "value" in link;
            const isActivePath =
              !isDropdown &&
              (link.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.path));

            return (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setHovered(link.label)}
              >
                {isDropdown ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      className={`relative flex items-center gap-1 p-1 rounded-md cursor-pointer hover:text-ucc-blue-600 transition-colors duration-200 ${
                        activeDropdown === link.label ? "text-ucc-blue-600" : ""
                      }`}
                    >
                      {link.label}
                      <motion.span
                        animate={{ rotate: activeDropdown === link.label ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ChevronDown size={16} />
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute left-0 top-full pt-3 origin-top"
                        >
                          <ul className="min-w-32 flex flex-col gap-1 p-2 rounded-xl bg-white/95 backdrop-blur-xl border border-ucc-blue-50 shadow-[0_14px_35px_-15px_rgba(30,136,229,0.35)]">
                            {link.value.map((innerLink) => (
                              <li key={innerLink.label}>
                                <NavLink
                                  to={innerLink.path}
                                  className={({ isActive }) =>
                                    isActive
                                      ? "block px-3 py-2 rounded-lg text-sm hover:bg-ucc-blue-50 hover:text-ucc-blue-600 transition-colors duration-200 cursor-pointer underline underline-offset-4 decoration-ucc-blue-400"
                                      : "block px-3 py-2 rounded-lg text-sm hover:bg-ucc-blue-50 hover:text-ucc-blue-600 transition-colors duration-200 cursor-pointer"
                                  }
                                >
                                  {innerLink.label}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    to={link.path}
                    className="relative py-1 hover:text-ucc-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                    {/* Underline indikator yang meluncur mengikuti hover / halaman aktif */}
                    {(hovered === link.label || (!hovered && isActivePath)) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 -bottom-1 h-[2px] w-full bg-ucc-blue-500 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </NavLink>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <motion.a
            href="/login"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center rounded-full bg-ucc-blue-600 text-white text-sm font-semibold px-5 py-2.5 shadow-[0_10px_24px_-8px_rgba(30,136,229,0.55)] hover:bg-ucc-blue-700 transition-colors duration-200"
          >
            Login
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-ucc-blue-700 p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu"
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-ucc-blue-50"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
              }}
              className="flex flex-col gap-4 font-body text-sm font-medium text-ucc-slate px-6 py-5"
            >
              {navLinks.map((link) => (
                <motion.li
                  key={link.label}
                  className="relative"
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  {"value" in link ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(link.label)}
                        className={`flex items-center gap-1 p-1 rounded-md cursor-pointer hover:text-ucc-blue-600 transition-colors duration-200 ${
                          activeDropdown === link.label ? "text-ucc-blue-600" : ""
                        }`}
                      >
                        {link.label}
                        <motion.span
                          animate={{ rotate: activeDropdown === link.label ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <ChevronDown size={16} />
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {activeDropdown === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 min-w-32 flex flex-col gap-1 p-2 rounded-xl bg-white/95 border border-ucc-blue-50">
                              {link.value.map((innerLink) => (
                                <li key={innerLink.label}>
                                  <NavLink
                                    to={innerLink.path}
                                    className="block px-3 py-2 rounded-lg text-sm hover:bg-ucc-blue-50 hover:text-ucc-blue-600 transition-colors duration-200"
                                  >
                                    {innerLink.label}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink
                      to={link.path}
                      className="hover:text-ucc-blue-600 transition-colors duration-200"
                    >
                      {link.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </motion.ul>
            <div className="px-6 pb-6">
              <a
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-full bg-ucc-blue-600 text-white text-sm font-semibold px-5 py-3"
              >
                Login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
