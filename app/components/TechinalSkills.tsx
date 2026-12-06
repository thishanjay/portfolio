"use client";
import { useState } from "react";
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const TechinalSkills = () => {
  const [activeTab, setActiveTab] = useState("languages");

  return (
    <section className="p-4 sm:p-6 md:p-10">
      <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
        Technical Skills
      </h1>
      <p className="mt-2 text-center text-sm sm:text-base text-gray-600 dark:text-gray-400">
        My expertise across various technologies and tools
      </p>

      <div className="flex justify-center mt-6">
        <div className="mx-auto inline-flex gap-2 sm:gap-3 md:gap-4 rounded-2xl bg-gray-100 p-2 text-gray-600 shadow-sm dark:bg-gray-800 dark:text-gray-400 flex-wrap justify-center">
          <button
            onClick={() => setActiveTab("languages")}
            className={`tech-skills text-sm sm:text-base ${
              activeTab === "languages"
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            Languages
          </button>
          <button
            onClick={() => setActiveTab("frameworks")}
            className={`tech-skills text-sm sm:text-base ${
              activeTab === "frameworks"
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            Frameworks
          </button>
          <button
            onClick={() => setActiveTab("concepts")}
            className={`tech-skills text-sm sm:text-base ${
              activeTab === "concepts"
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            Concepts
          </button>
        </div>
      </div>

      <div className="mt-6 mx-4 flex justify-center gap-4 sm:gap-6 md:gap-8 rounded-xl bg-gray-100 p-4 sm:p-5 md:p-6 text-2xl sm:text-3xl md:text-4xl text-gray-700 shadow-sm dark:bg-gray-800 dark:text-gray-300 flex-wrap">
        {activeTab === "languages" && (
          <>
            <SiC />
            <SiCplusplus />
            <FaJava />
            <SiPython />
            <SiJavascript />
          </>
        )}

        {activeTab === "frameworks" && (
          <>
            <SiReact />
            <SiNextdotjs />
            <SiTailwindcss />
            <SiNodedotjs />
          </>
        )}

        {activeTab === "concepts" && (
          <div className="text-center text-xs sm:text-sm md:text-lg w-full">
            <p>OOP</p>
            <p>Data Structures & Algorithms</p>
            <p>REST APIs</p>
            <p>Concurrency</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TechinalSkills;
