import type { HTMLAttributes } from "react";

interface AcuityLogoProps extends HTMLAttributes<HTMLDivElement> {
  hideTaglineOnMobile?: boolean;
}

export function AcuityLogo({
  hideTaglineOnMobile = false,
  className = "",
  ...props
}: AcuityLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} {...props}>
      <svg
        viewBox="0 0 114 114"
        fill="none"
        aria-hidden="true"
        className="h-12 w-12 shrink-0"
      >
        <path
          d="M57 4 98 90 77 90 65 54 49 54 37 90 16 90Z"
          fill="#143840"
        />
        <path
          d="M57 4 83 38 75 46 65 20 57 28 49 20 39 46 31 38Z"
          fill="#10323c"
        />
        <path
          d="M57 20c3.3 0 6-2.7 6-6s-2.7-6-6-6-6 2.7-6 6 2.7 6 6 6Z"
          fill="#c9b579"
        />
        <path
          d="M57 36v54"
          stroke="#0c1f25"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M57 36l10 16H47l10-16Z"
          fill="#0c1f25"
        />
      </svg>

      <div className="leading-none">
        <span className="block font-sans text-sm font-black uppercase tracking-[0.32em] text-[#143840]">
          ACUITY
        </span>
        <span
          className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c9b579] ${
            hideTaglineOnMobile ? "hidden md:block" : ""
          }`}
        >
          Where Accuracy Meets Knowledge
        </span>
      </div>
    </div>
  );
}
