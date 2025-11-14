"use client";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Layout from "../Layout";
import { useState } from "react";

const Menu = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      const isMobile = window.innerWidth < 1024;
      section.scrollIntoView({
        behavior: "smooth",
        block: isMobile ? "start" : "center"
      });
      setOpen(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full bg-white z-50">
      <Layout>
        <div className="flex justify-between items-center px-8 h-24">
          <Link href="/">
            <Image
              src="/assets/logo.png"
              alt="Logo"
              width={128}
              height={128}
              className="object-contain"
            />
          </Link>
          <ul className="hidden lg:flex justify-around items-center w-[40%]">
            <li onClick={() => scrollToSection("collection")}>Coleção</li>
            <li onClick={() => scrollToSection("about")}>Sobre</li>
            <li onClick={() => scrollToSection("contact")}>Contato</li>
            <Button onClick={() => scrollToSection("contact")}>
              Fale Conosco
            </Button>
          </ul>

          <button
            className="lg:hidden flex flex-col gap-1"
            onClick={() => setOpen(!open)}
          >
            <span className="w-6 h-[3px] bg-primary-400 rounded" />
            <span className="w-6 h-[3px] bg-primary-400 rounded" />
            <span className="w-6 h-[3px] bg-primary-400 rounded" />
          </button>
        </div>
      </Layout>

      <div
        className={`lg:hidden w-full bg-white border-t border-gray-200 px-8 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] 
          ${open
            ? "max-h-96 opacity-100 py-4 translate-y-0"
            : "max-h-0 opacity-0 py-0 -translate-y-3"
          }
      `}
      >
        <ul className="flex flex-col gap-6 text-lg font-medium text-gray-800">
          <li onClick={() => scrollToSection("collection")}>Coleção</li>
          <li onClick={() => scrollToSection("about")}>Sobre</li>
          <li onClick={() => scrollToSection("contact")}>Contato</li>

          <Button onClick={() => scrollToSection("contact")}>
            Fale Conosco
          </Button>
        </ul>
      </div>
    </div>
  );
};

export default Menu;
