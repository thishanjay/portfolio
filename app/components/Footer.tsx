import React from "react";

const Footer = () => {
  return (
    <footer className="mx-2 sm:mx-4 md:mx-6 lg:mx-10 mt-8 sm:mt-12 md:mt-16 lg:mt-20 border-t border-gray-200 dark:border-gray-800">
      <div className="flex flex-col items-center justify-between gap-2 sm:gap-3 p-3 sm:p-4 md:p-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left sm:flex-row">
        <div>© 2026 ThishanJay</div>

        <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
          <span>Made with</span>
          <img
            src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Red%20Heart.png"
            alt="love"
            width={16}
            height={16}
            className="sm:w-[18px] sm:h-[18px]"
          />
          <span>using Next.js & Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
