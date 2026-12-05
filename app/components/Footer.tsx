import React from "react";

const Footer = () => {
  return (
    <footer className="mx-4 mt-12 border-t border-gray-200 dark:border-gray-800 sm:mx-6 sm:mt-16 md:mx-10 md:mt-20">
      <div className="flex flex-col items-center justify-between gap-3 p-4 text-center text-xs text-gray-600 dark:text-gray-400 sm:flex-row sm:gap-2 sm:p-6 sm:text-left sm:text-sm">
        <div>© 2026 ThishanJay</div>

        <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
          <span>Made with</span>
          <img
            src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Red%20Heart.png"
            alt="love"
            width={18}
            height={18}
          />
          <span>using Next.js & Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
