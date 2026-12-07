
import React from "react";
import Link from "next/link";
import {
  Globe,
  CalendarDays,
  LayoutDashboard,
  Bug,
  ArrowUpRight,
  Code2,
  MessageSquare,
  Rocket,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Business Website Development",
    description:
      "Modern, responsive websites that help businesses establish a strong online presence and reach more customers.",
    icon: Globe,
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Booking & Appointment Systems",
    description:
      "User-friendly booking experiences that make it easier for customers to explore services and request appointments.",
    icon: CalendarDays,
    technologies: ["Next.js", "TypeScript", "Supabase"],
  },
  {
    number: "03",
    title: "Custom Web Applications",
    description:
      "Tailored web applications, dashboards, and management tools designed around your specific business needs.",
    icon: LayoutDashboard,
    technologies: ["React", "Node.js", "Express"],
  },
  {
    number: "04",
    title: "Website Fixes & Improvements",
    description:
      "Troubleshooting bugs, improving responsive layouts, refining user interfaces, and enhancing existing websites.",
    icon: Bug,
    technologies: ["React", "JavaScript", "CSS"],
  },
];

const process = [
  {
    number: "01",
    title: "Understanding",
    description:
      "We discuss your idea, business requirements, and project goals.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Planning",
    description:
      "I plan the structure, features, and user experience of your project.",
    icon: LayoutDashboard,
  },
  {
    number: "03",
    title: "Development",
    description:
      "I build and test the solution, keeping you updated along the way.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Your project is deployed and handed over with the necessary guidance.",
    icon: Rocket,
  },
];

const ServicesPage = () => {
  return (
    <main className="min-h-screen px-6 py-24 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <section className="mb-20">
          <p className="mb-4 font-mono text-sm text-gray-700 dark:text-gray-300">
            WHAT I CAN DO
          </p>

          <h1 className="mb-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Services<span className="text-gray-700 dark:text-gray-300">.</span>
          </h1>

          <p className="max-w-2xl text-base leading-8 text-gray-700 dark:text-gray-300 sm:text-lg">
            I build practical, modern web solutions that help businesses
            establish their online presence, improve their workflows, and
            solve real-world problems.
          </p>
        </section>

        {/* Services */}
        <section className="mb-28">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">What I offer</h2>
            <span className="font-mono text-sm text-gray-700 dark:text-gray-300">
              04 SERVICES
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group rounded-2xl border border-gray-200 p-7 transition-all duration-300 hover:border-gray-400 dark:border-white/10 dark:hover:border-white/30 sm:p-9"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-sm text-gray-700 dark:text-gray-300">
                      {service.number}
                    </span>

                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-gray-700 dark:text-gray-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <h3 className="mb-3 text-xl font-medium">
                    {service.title}
                  </h3>

                  <p className="mb-7 text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-700 dark:border-white/10 dark:text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section className="mb-28">
          <div className="mb-10">
            <p className="mb-3 font-mono text-sm text-gray-700 dark:text-gray-300">
              HOW I WORK
            </p>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              My Development Process
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number}>
                  <div className="mb-5 flex items-center gap-3">
                    <Icon size={20} className="text-gray-700 dark:text-gray-300" />
                    <span className="font-mono text-sm text-gray-700 dark:text-gray-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mb-2 font-medium">{step.title}</h3>

                  <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-2xl border border-gray-200 px-7 py-12 text-center dark:border-white/10 sm:px-12 sm:py-16">
          <p className="mb-4 font-mono text-sm text-gray-700 dark:text-gray-300">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="mb-5 text-3xl font-semibold sm:text-4xl">
            Let&apos;s build something together.
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-sm leading-7 text-gray-700 dark:text-gray-300">
            Have an idea or need help with an existing website?
            I&apos;d love to hear about your project.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3 text-sm text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </Link>
        </section>

      </div>
    </main>
  );
};

export default ServicesPage;
