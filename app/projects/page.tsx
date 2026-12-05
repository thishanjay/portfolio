import Image from "next/image";
import { projects } from "../components/Projects";

const ProjectsPage = () => {
  return (
    <section className="bg-gray-50/80 px-10 pt-10 pb-10 dark:bg-gray-900/80">
      <h1 className="text-center text-4xl font-bold text-gray-900 dark:text-white">
        Projects
      </h1>
      <p className="mt-2 text-center text-lg text-gray-600 dark:text-gray-400">
        Checkout some of my recent work
      </p>
      <div className="mt-6 grid gap-8 px-5 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white/90 p-5 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-gray-900/70 dark:hover:bg-gray-800/70"
          >
            <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl">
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