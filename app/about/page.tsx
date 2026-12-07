export default function Page() {
  return (
    <div className="px-4 py-8 sm:px-6 md:px-10 md:py-10">
      <p className="px-2 sm:px-4 md:px-20 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-400">
        I’m an undergraduate Computer Science (Honours) student at the
        University of Peradeniya and a passionate Full-Stack Developer who
        enjoys turning ideas into meaningful, real-world products.
        <br />
        <br />
        I work comfortably across the full stack — from building clean,
        responsive interfaces with React and Next.js to designing scalable
        backend systems and thinking through system design and problem-solving
        challenges.
        <br />
        <br />
        I’m a fast learner and naturally curious, which drives me to
        continuously improve and build side projects that solve real problems.
        One project I’m particularly proud of is{" "}
        <a
          href="https://donation.pdn.ac.lk/index.php"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:opacity-80 transition"
        >
          rebuilding the University of Peradeniya website
        </a>{" "}
        with a focus on usability and modern design. I believe technology should
        be used to make the world a better place.
        <br />
        <br />
        Outside of coding, I enjoy playing basketball and drawing, which help
        fuel my creativity and discipline.
        <br />
        <br />
        Currently, I’m seeking internship opportunities and exploring research
        and higher studies.
      </p>

      <h1 className="mb-4 sm:mb-6 mt-8 sm:mt-12 text-center text-xl sm:text-2xl md:text-3xl text-gray-900 dark:text-white">
        Education
      </h1>

      <div className="mx-2 sm:mx-4 md:m-10 mt-4 sm:mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 md:p-6 shadow-sm dark:border-white/5 dark:bg-gray-900">
          <h3 className="text-base sm:text-lg font-bold">Undergraduate</h3>
          <p className="text-sm sm:text-base font-bold">
            BSc. (Honours) in Computer Science
          </p>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            University of Peradeniya
          </p>
          <div className="mt-2 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <p>Jan 2024 – Present</p>
            <p>Peradeniya, Kandy, Sri Lanka</p>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 md:p-6 shadow-sm dark:border-white/5 dark:bg-gray-900">
          <h3 className="text-base sm:text-lg font-bold">College</h3>
          <p className="text-sm sm:text-base font-bold">St. Anne's College</p>
          <div className="mt-2 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <p>Jan 2022 – Jan 2024</p>
            <p>Kurunegala, Sri Lanka</p>
          </div>
        </div>
      </div>
    </div>
  );
}
