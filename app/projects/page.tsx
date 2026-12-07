import Image from "next/image";
import { projects } from "../data/projects";

const ProjectsPage = () => {
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  return (
    <section className="relative z-0 bg-gray-50/80 px-4 pt-6 pb-6 dark:bg-gray-900/80 sm:px-6 sm:pt-8 sm:pb-8 md:px-10 md:pt-10 md:pb-10 mt-4">
      <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8 sm:px-2 md:px-5">
        {sortedProjects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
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
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
