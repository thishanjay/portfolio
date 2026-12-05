import Image from "next/image";
import { projects } from "../components/Projects";

const ProjectsPage = () => {
  return (
    <section className="bg-gray-50/80 px-4 pt-8 pb-8 dark:bg-gray-900/80 sm:px-6 sm:pt-10 sm:pb-10 lg:px-10">
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 sm:px-5 md:grid-cols-3">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-0 rounded-2xl border border-gray-200 bg-white/90 p-4 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-900/70 dark:hover:bg-gray-800/70 sm:p-5"
          >
            <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl sm:h-40">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition group-hover:scale-105"
              />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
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