import Image from "next/image";
import Link from "next/link";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

export const projects = [
  {
    title: "GRADIFY",
    description: "The GPA Calculator - Gradify is a responsive GPA and CGPA calculator for University of Peradeniya students, with grade tracking, saved results, and CSV export.",
    image: "/projects/gradify.png",
    link: "https://www.mygpacalculator.online/",
  },
  {
    title: "CareBridge",
    description: "CareBridge is a mental health support platform with a web app and API for counselling access, bookings, session history, and emergency alerts. It supports login, including Google sign-in, and real-time communication features.",
    image: "/projects/carebridge.png",
    link: "#",
  },
  {
    title: "Rebuild Peradeniya - Donation Website",
    description: "The official Information and donation portal for the University of Peradeniya after the Ditwah Floods in Nov 2025",
    image: "/projects/rebuild-pera.png",
    link: "https://donation.pdn.ac.lk//index.php",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-gray-50/80 px-10 pt-10 pb-10 dark:bg-gray-900/80"
    >
      <h1 className="text-center text-4xl font-bold text-gray-900 dark:text-white">
        Featured Projects
      </h1>
      <p className="mt-2 text-center text-lg text-gray-600 dark:text-gray-400">
        Checkout some of my recent work
      </p>
      <div className="mt-6 grid gap-8 px-5 sm:grid-cols-2 md:grid-cols-3">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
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
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/projects">
          <button className="group flex items-center gap-2 rounded-2xl border border-gray-300 px-5 py-2 text-gray-700 transition hover:bg-gray-100 dark:border-white/20 dark:text-gray-300 dark:hover:bg-white/10">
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
