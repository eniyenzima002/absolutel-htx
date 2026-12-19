"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Menu, X } from "lucide-react";
import { FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa";
import { ARTIST_SUBMISSION_URL } from "@/lib/data";

const links = [
  ["Home", "home"],
  ["Upcoming Shows", "events"],
  ["Artists", "artists"],
  ["Submit", ARTIST_SUBMISSION_URL],
  ["Contact", "contact"],
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAdminPage = pathname.startsWith("/dashboard");
  const isLoginPage = pathname === "/login";
  const menuLinks = isLoginPage ? links.filter(([, target]) => target !== ARTIST_SUBMISSION_URL) : links;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function goToSection(target: string) {
    setOpen(false);

    if (target.startsWith("/")) {
      router.push(target);
      return;
    }

    if (pathname !== "/") {
      router.push(`/#${target}`);
      return;
    }

    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (isAdminPage) return null;

  return (
    <>
      <header className="inset-x-0 top-0 z-40">
        <div
          className={`inset-x-0 top-0 z-50 transition-all duration-300 ${
            scrolled
              ? "fixed bg-black/80 backdrop-blur-md shadow-lg"
              : "absolute bg-transparent"
          }`}
        >
          <div className="flex justify-between px-4 py-4 sm:px-6">
            <motion.button
              onClick={() => goToSection("home")}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            >
              <Home
                className="text-white/70 hover:text-amber-300 hidden sm:inline"
                size={43}
              />
            </motion.button>

            <motion.div
              className="flex items-center gap-5"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            >
              <a
                href="https://www.youtube.com/@absolutelyhtx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition hover:text-red-500"
                aria-label="Absolutely HTX on YouTube"
              >
                <FaYoutube size={30} />
              </a>

              <a
                href="https://open.spotify.com/playlist/3hEt0nS3NEHO8R90iCaNPa?si=Bsq6fq2BTOmQMDYjmyynNg&pi=tvp4JHsPTTG9B&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGn8wtmHce9f6VDcQk47OPiHH0_cStY7nu9QMNY0eO4IsT96HL52uZ3jznyu6Q_aem_24_VWjO6GTq_kGDmIXb2iw&nd=1&dlsi=19219d31774543b0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition hover:text-emerald-500"
                aria-label="Absolutely HTX on Spotify"
              >
                <FaSpotify size={30} />
              </a>

              <a
                href="https://www.instagram.com/absolutelyhtx/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition hover:text-pink-500"
                aria-label="Absolutely HTX on Instagram"
              >
                <FaInstagram size={28} />
              </a>

              <button
                className="text-white/70 transition hover:text-amber-300"
                onClick={() => setOpen(!open)}
                aria-label="Open menu"
              >
                <Menu size={45} />
              </button>
            </motion.div>
            
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col justify-start p-7 uppercase gap-5 bg-black/90">
          <button
            className="absolute top-6 right-7 text-4xl"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={45} className="text-red-600" />
          </button>

          {menuLinks.map(([label, target], index) => {
            const animation = {
              initial: { opacity: 0, y: 18 },
              animate: { opacity: 1, y: 0 },
              transition: {
                duration: 0.45,
                ease: "easeOut" as const,
                delay: 0.08 * index,
              },
            };
            const className = `w-fit text-left text-2xl font-normal transition ${
              isLoginPage
                ? "bg-gradient-to-r from-lime-300 via-purple-400 to-amber-300 bg-clip-text text-transparent"
                : "text-butter/70"
            }`;

            return target === ARTIST_SUBMISSION_URL ? (
              <motion.a
                key={target}
                href={target}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Submit (opens in a new tab)"
                onClick={() => setOpen(false)}
                className={className}
                {...animation}
              >
                {label}
              </motion.a>
            ) : (
              <motion.button
                key={target}
                onClick={() => goToSection(target)}
                className={className}
                {...animation}
              >
                {label}
              </motion.button>
            );
          })}
        </div>
      )}
    </>
  );
}
