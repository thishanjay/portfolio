import Image from "next/image";
import Link from "next/link";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { projects } from "../data/projects";

const Projects = () => {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <section
      id="projects"
      className="bg-gray-50/80 px-4 pt-6 pb-6 dark:bg-gray-900/80 sm:px-6 sm:pt-8 sm:pb-8 md:px-10 md:pt-10 md:pb-10"
    >
      <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
        Featured Projects
      </h1>
      <p className="mt-2 text-center text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400">
        Checkout some of my recent work
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8 sm:px-2 md:px-5">
        {featuredProjects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            className="group min-w-0 rounded-2xl border border-gray-200 bg-white/90 p-3 sm:p-4 md:p-5 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-900/70 dark:hover:bg-gray-800/70"
          >
            <div className="relative mb-3 sm:mb-4 h-40 w-full overflow-hidden rounded-xl sm:h-40">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition group-hover:scale-105"
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-6 sm:mt-8 md:mt-10 flex justify-center">
        <Link href="/projects">
          <button className="group flex items-center gap-2 rounded-2xl border border-gray-300 px-4 py-2 sm:px-5 sm:py-2 text-sm sm:text-base text-gray-700 transition hover:bg-gray-100 dark:border-white/20 dark:text-gray-300 dark:hover:bg-white/10">
            View all projects
            <span className="transition-transform group-hover:translate-x-1">
              <MdKeyboardDoubleArrowRight />
            </span>
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Projects;
