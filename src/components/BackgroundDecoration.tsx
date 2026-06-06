/** Decorative kitchen-themed SVG illustrations scattered across the section background */
export function BackgroundDecoration() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Spatula — top left */}
      <svg
        className="absolute -left-2 top-8 h-24 w-24 opacity-40 sm:left-4 sm:top-12 sm:h-32 sm:w-32 lg:left-8"
        viewBox="0 0 80 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M40 5 C30 5 22 15 22 28 L22 70 C22 85 30 95 40 95 C50 95 58 85 58 70 L58 28 C58 15 50 5 40 5Z"
          stroke="#e8c9a8"
          strokeWidth="2"
          fill="none"
        />
        <line x1="40" y1="95" x2="40" y2="115" stroke="#e8c9a8" strokeWidth="2" />
        <ellipse cx="40" cy="115" rx="8" ry="4" stroke="#e8c9a8" strokeWidth="2" fill="none" />
      </svg>

      {/* Cooking pot — bottom left */}
      <svg
        className="absolute -bottom-4 left-0 h-28 w-28 opacity-35 sm:bottom-8 sm:left-4 sm:h-36 sm:w-36 lg:left-12"
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="50" cy="55" rx="40" ry="20" stroke="#e8c9a8" strokeWidth="2" fill="none" />
        <path
          d="M15 55 L15 35 C15 20 30 10 50 10 C70 10 85 20 85 35 L85 55"
          stroke="#e8c9a8"
          strokeWidth="2"
          fill="none"
        />
        <line x1="10" y1="30" x2="5" y2="20" stroke="#e8c9a8" strokeWidth="2" />
        <line x1="90" y1="30" x2="95" y2="20" stroke="#e8c9a8" strokeWidth="2" />
      </svg>

      {/* Plate with utensils — top right */}
      <svg
        className="absolute -right-4 top-4 h-28 w-28 opacity-35 sm:right-2 sm:top-8 sm:h-36 sm:w-36 lg:right-8"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="55" r="30" stroke="#e8c9a8" strokeWidth="2" fill="none" />
        <line x1="70" y1="15" x2="75" y2="5" stroke="#e8c9a8" strokeWidth="2" />
        <line x1="75" y1="5" x2="80" y2="5" stroke="#e8c9a8" strokeWidth="2" />
        <line x1="30" y1="15" x2="25" y2="5" stroke="#e8c9a8" strokeWidth="2" />
        <line x1="20" y1="5" x2="25" y2="5" stroke="#e8c9a8" strokeWidth="2" />
      </svg>

      {/* Sparkle / sunburst icons */}
      <Sparkle className="absolute left-[20%] top-[15%] h-6 w-6 opacity-50 sm:h-8 sm:w-8" />
      <Sparkle className="absolute right-[25%] top-[25%] h-5 w-5 opacity-40 sm:h-7 sm:w-7" />
      <Sparkle className="absolute bottom-[30%] right-[15%] h-6 w-6 opacity-45 sm:h-8 sm:w-8" />
      <Sparkle className="absolute bottom-[20%] left-[35%] h-4 w-4 opacity-35 sm:h-6 sm:w-6" />
    </div>
  );
}

interface SparkleProps {
  className?: string;
}

function Sparkle({ className }: SparkleProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z"
        stroke="#e8c9a8"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}
