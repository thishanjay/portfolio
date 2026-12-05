"use client";

import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-30 rounded-3xl border border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
      <div className="relative mx-2 sm:mx-4 md:mx-6 flex items-center justify-between p-4">
        <a
          href="/"
          className="text-xl font-semibold text-gray-900 dark:text-white"
        >
          ThishanJay
        </a>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-gray-700 focus:outline-none dark:text-gray-200"
          >
            ☰
          </button>
        </div>

        <div
          className={`${isOpen ? "flex" : "hidden"} absolute right-0 top-full z-50 mt-2 flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-800 dark:bg-gray-900 md:static md:mt-0 md:flex md:flex-row md:gap-4 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <a
            href="about"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            [About]
          </a>
          <a
            href="skills"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            [Skills]
          </a>
          <a
            href="projects"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            [Projects]
          </a>
          <a
            href="contact"
            className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            [Contact Me]
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
