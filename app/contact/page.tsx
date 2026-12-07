
import React from "react";
import Link from "next/link";
import { Mail, Code2, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

const contactMethods = [
  {
    name: "Email",
    value: "thishanishere@gmail.com",
    href: "mailto:thishanishere@gmail.com",
    icon: "mail",
  },
  {
    name: "GitHub",
    value: "thishanjay",
    href: "https://github.com/thishanjay",
    icon: "github",
  },
  {
    name: "LinkedIn",
    value: "Connect with me",
    href: "www.linkedin.com/in/thishan-jayasundara",
    icon: "linkedin",
  },
];

const iconMap = {
  mail: Mail,
  github: Code2,
  linkedin: BriefcaseBusiness,
};

const Page = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full max-w-2xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 font-mono text-sm text-gray-500 dark:text-gray-400">
            GET IN TOUCH
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Let's work together<span className="text-gray-400">.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            Have a project in mind, an opportunity, or just want to say hello?
            Feel free to reach out. I'd be happy to hear from you.
          </p>
        </div>

        {/* Email CTA */}
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-900 sm:p-8">
          <Mail
            size={28}
            strokeWidth={1.5}
            className="mx-auto mb-4 text-gray-700 dark:text-gray-300"
          />

          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            Send me an email
          </h2>

          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            The best way to get in touch with me.
          </p>

          <a
            href="mailto:thishanishere@gmail.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Contact me
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Other Contact Methods */}
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 justify-center">
          {contactMethods.slice(1).map((method) => {
            const Icon = iconMap[method.icon as keyof typeof iconMap];

            if (!Icon) return null;

            return (
              <Link
                key={method.name}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-gray-400 dark:border-gray-800 dark:hover:border-gray-600"
              >
                <Icon
                  size={20}
                  className="shrink-0 text-gray-600 dark:text-gray-400"
                />

                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {method.name}
                  </p>
                  <p className="truncate text-xs text-gray-600 dark:text-gray-400">
                    {method.value}
                  </p>
                </div>

                <ArrowUpRight
                  size={14}
                  className="ml-auto shrink-0 text-gray-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            );
          })}
        </div>

        {/* Availability */}
        <p className="mt-10 text-center text-sm text-gray-600 dark:text-gray-400">
          Open to freelance projects, internships, and collaborations.
        </p>
      </div>
    </main>
  );
};

export default Page;
