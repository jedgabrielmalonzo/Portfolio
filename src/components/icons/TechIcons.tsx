import Image from "next/image";
import { cn } from "@/lib/utils";
import type { TechIconKey } from "@/types/portfolio";

interface TechIconProps {
  icon: TechIconKey;
  className?: string;
}

export function TechIcon({ icon, className = "h-7 w-7" }: TechIconProps) {
  switch (icon) {
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="6" fill="#3178C6" />
          <path d="M8.5 16.5H16.5V18.8H13.7V27H11.3V18.8H8.5V16.5Z" fill="#FFFFFF" />
          <path
            d="M17.8 26.2V23.8C18.6 24.4 19.6 24.8 20.6 24.8C21.8 24.8 22.4 24.3 22.4 23.6C22.4 22.9 21.8 22.6 20.3 22C18.3 21.2 17.5 20.1 17.5 18.6C17.5 16.7 19.1 15.4 21.4 15.4C22.5 15.4 23.5 15.7 24.3 16.1V18.4C23.5 17.9 22.5 17.6 21.5 17.6C20.5 17.6 19.9 18 19.9 18.6C19.9 19.3 20.5 19.6 21.9 20.2C23.9 21 24.8 22 24.8 23.6C24.8 25.8 23.1 27.1 20.6 27.1C19.4 27.1 18.4 26.7 17.8 26.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="6" fill="#F7DF1E" />
          <path
            d="M15.6 23.8C15.6 25.9 14.3 27 12.4 27C11.1 27 10.2 26.4 9.7 25.4L11.6 24.2C11.9 24.7 12.2 25 12.7 25C13.2 25 13.5 24.7 13.5 23.6V16.4H15.6V23.8Z"
            fill="#151312"
          />
          <path
            d="M17.6 25.7L19.5 24.5C20 25.1 20.7 25.5 21.6 25.5C22.5 25.5 23.1 25 23.1 24.3C23.1 23.5 22.4 23.1 21.1 22.6L20.4 22.3C18.5 21.5 17.6 20.5 17.6 18.7C17.6 17 18.9 15.8 21.1 15.8C22.6 15.8 23.7 16.4 24.4 17.6L22.6 18.8C22.2 18.1 21.7 17.8 21.1 17.8C20.4 17.8 20 18.2 20 18.7C20 19.3 20.4 19.7 21.7 20.2L22.4 20.5C24.5 21.4 25.5 22.4 25.5 24.3C25.5 26.4 23.9 27.5 21.7 27.5C19.6 27.5 18.3 26.7 17.6 25.7Z"
            fill="#151312"
          />
        </svg>
      );

    case "react":
    case "reactnative":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#16202A" />
          <circle
            cx="16"
            cy="16"
            r="2.2"
            fill={icon === "reactnative" ? "#38BDF8" : "#61DAFB"}
          />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            stroke={icon === "reactnative" ? "#38BDF8" : "#61DAFB"}
            strokeWidth="1.5"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            transform="rotate(60 16 16)"
            stroke={icon === "reactnative" ? "#38BDF8" : "#61DAFB"}
            strokeWidth="1.5"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="4"
            transform="rotate(120 16 16)"
            stroke={icon === "reactnative" ? "#38BDF8" : "#61DAFB"}
            strokeWidth="1.5"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <circle cx="16" cy="16" r="14.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
          <path d="M11 22V10L22.5 24" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21 10V17.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path
            d="M16 10C12.8 10 10.8 11.6 10 14.8C11.2 13.2 12.6 12.6 14.2 13C15.1 13.2 15.8 13.9 16.5 14.6C17.7 15.8 19.1 17.2 22 17.2C25.2 17.2 27.2 15.6 28 12.4C26.8 14 25.4 14.6 23.8 14.2C22.9 14 22.2 13.3 21.5 12.6C20.3 11.4 18.9 10 16 10ZM10 17.2C6.8 17.2 4.8 18.8 4 22C5.2 20.4 6.6 19.8 8.2 20.2C9.1 20.4 9.8 21.1 10.5 21.8C11.7 23 13.1 24.4 16 24.4C19.2 24.4 21.2 22.8 22 19.6C20.8 21.2 19.4 21.8 17.8 21.4C16.9 21.2 16.2 20.5 15.5 19.8C14.3 18.6 12.9 17.2 10 17.2Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "framer":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path d="M9 7H23V14H16L9 7Z" fill="#00AAFF" />
          <path d="M9 14H16L23 21H9V14Z" fill="#0055FF" />
          <path d="M9 21H16V27L9 21Z" fill="#0099FF" opacity="0.85" />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path d="M6 4H26L24.2 24.5L16 27.5L7.8 24.5L6 4Z" fill="#E34F26" />
          <path d="M16 6V25.5L22.5 23.2L24 6H16Z" fill="#EF652A" />
          <path
            d="M10.5 9.5H21.5L21.2 12.3H13.3L13.6 15H21L20.3 22L16 23.4L11.7 22L11.4 18.8H14.2L14.4 20.3L16 20.8L17.6 20.3L17.8 17.7H11L10.5 9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path d="M6 4H26L24.2 24.5L16 27.5L7.8 24.5L6 4Z" fill="#1572B6" />
          <path d="M16 6V25.5L22.5 23.2L24 6H16Z" fill="#33A9DC" />
          <path
            d="M10.5 9.5H21.5L21 12.2H11L10.5 9.5ZM11.2 14.5H20.8L20.2 22L16 23.4L11.8 22L11.5 18.8H14.3L14.5 20.3L16 20.8L17.6 20.3L17.8 17.2H11.4L11.2 14.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0A2540" />
          <path d="M17.5 6.5L8.5 15.5L11.3 18.3L23.1 6.5H17.5Z" fill="#54C5F8" />
          <path d="M17.5 14.8L12.7 19.6L17.5 24.5H23.1L18.3 19.6L23.1 14.8H17.5Z" fill="#01579B" />
          <path d="M12.7 19.6L15.5 16.8L18.3 19.6L15.5 22.4L12.7 19.6Z" fill="#29B6F6" />
        </svg>
      );

    case "dart":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0A192F" />
          <path d="M10.5 9.5L19.5 7L25 12.5V22.5H14L8.5 17L10.5 9.5Z" fill="#0175C2" />
          <path d="M10.5 9.5L25 22.5H14L8.5 17L10.5 9.5Z" fill="#40C4FF" />
          <path d="M19.5 7L10.5 9.5L17 15.5H25V12.5L19.5 7Z" fill="#29B6F6" opacity="0.85" />
        </svg>
      );

    case "expo":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="6" fill="#111827" />
          <g transform="translate(3.5 3.5) scale(0.71)">
            <path
              d="M0 20.084c.043.53.23 1.063.718 1.778.58.849 1.576 1.315 2.303.567.49-.505 5.794-9.776 8.35-13.29a.761.761 0 011.248 0c2.556 3.514 7.86 12.785 8.35 13.29.727.748 1.723.282 2.303-.567.57-.835.728-1.42.728-2.046 0-.426-8.26-15.798-9.092-17.078-.8-1.23-1.044-1.498-2.397-1.542h-1.032c-1.353.044-1.597.311-2.398 1.542C8.267 3.991.33 18.758 0 19.77Z"
              fill="#FFFFFF"
            />
          </g>
        </svg>
      );

    case "esp32":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#2A0F0E" />
          <rect x="9" y="9" width="14" height="14" rx="2.5" stroke="#E7352C" strokeWidth="2" fill="#E7352C" fillOpacity="0.2" />
          <path d="M12 6V9M16 6V9M20 6V9M12 23V26M16 23V26M20 23V26M6 12H9M6 16H9M6 20H9M23 12H26M23 16H26M23 20H26" stroke="#F87171" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12.5 16.5C14.4 14.6 17.6 14.6 19.5 16.5M14.3 18.4C15.2 17.5 16.8 17.5 17.7 18.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "arduino":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#00979D" />
          <circle cx="11.5" cy="16" r="4.5" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="20.5" cy="16" r="4.5" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M9.8 16H13.2M18.8 16H22.2M20.5 14.3V17.7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path d="M16 4L26.4 10V22L16 28L5.6 22V10L16 4Z" fill="#5FA04E" />
          <path d="M12.5 20V12L19.5 20V12" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#27272A" />
          <path d="M7.5 16.5H15C15 13 13.3 11.2 11.2 11.2C8.9 11.2 7.5 13.3 7.5 16C7.5 18.8 9 20.8 11.4 20.8C13.1 20.8 14.1 20 14.7 19" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M17.5 11.5L24.5 20.5M24.5 11.5L17.5 20.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18202C" />
          <path
            d="M15.8 6.5C11.9 6.5 12.2 8.2 12.2 8.2L12.2 10.6H16V11.6H9.8C9.8 11.6 7 11.3 7 15.8C7 20.3 9.4 20 9.4 20H11.2V17.7C11.2 17.7 11.1 15.3 13.5 15.3H17.8C17.8 15.3 20 15.4 20 13.2V8.8C20 8.8 20.3 6.5 15.8 6.5ZM13.8 8.2C14.3 8.2 14.7 8.6 14.7 9.1C14.7 9.6 14.3 10 13.8 10C13.3 10 12.9 9.6 12.9 9.1C12.9 8.6 13.3 8.2 13.8 8.2Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 25.5C20.1 25.5 19.8 23.8 19.8 23.8V21.4H16V20.4H22.2C22.2 20.4 25 20.7 25 16.2C25 11.7 22.6 12 22.6 12H20.8V14.3C20.8 14.3 20.9 16.7 18.5 16.7H14.2C14.2 16.7 12 16.6 12 18.8V23.2C12 23.2 11.7 25.5 16.2 25.5ZM18.2 23.8C17.7 23.8 17.3 23.4 17.3 22.9C17.3 22.4 17.7 22 18.2 22C18.7 22 19.1 22.4 19.1 22.9C19.1 23.4 18.7 23.8 18.2 23.8Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <ellipse cx="16" cy="16" rx="14.5" ry="9.5" fill="#777BB4" stroke="#FFFFFF" strokeWidth="1" />
          <path
            d="M7.5 19.5V13.5H10.2C11.4 13.5 12 14.2 12 15.3C12 16.4 11.4 17.1 10.2 17.1H8.9M14 19.5V11.5M14 14.6C14.5 13.9 15.2 13.5 16.1 13.5C17.1 13.5 17.7 14.1 17.7 15.3V19.5M20 19.5V13.5H22.7C23.9 13.5 24.5 14.2 24.5 15.3C24.5 16.4 23.9 17.1 22.7 17.1H21.4"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
          <path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
          <path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z" />
          <path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z" />
          <path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z" />
        </svg>
      );

    case "csharp":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#9B4F96" d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z" />
          <path fill="#68217A" d="M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z" />
          <path fill="#FFFFFF" d="M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6zM97 66.2l.9-4.3h-4.2v-4.7h5.1L100 51h4.9l-1.2 6.1h3.8l1.2-6.1h4.8l-1.2 6.1h2.4v4.7h-3.3l-.9 4.3h4.2v4.7h-5.1l-1.2 6h-4.9l1.2-6h-3.8l-1.2 6h-4.8l1.2-6h-2.4v-4.7H97zm4.8 0h3.8l.9-4.3h-3.8l-.9 4.3z" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#172A3A" />
          <path
            d="M21.8 10.5C20.6 9.3 18.6 8.8 16.4 9.3C14.2 8.8 11.8 9.2 10.4 10.6C8.8 12.2 8.7 15.1 9.5 17.8C10 19.6 11.4 20.4 12.6 19.6V23.2C12.6 24.4 13.5 25 14.5 25C15.5 25 16.2 24.2 16.2 23V20.5C16.7 20.6 17.2 20.6 17.7 20.5V23.5C17.7 24.5 18.5 25 19.4 25C20.3 25 21 24.2 21 23V18.5C22.8 17.2 23.6 12.3 21.8 10.5Z"
            fill="#4169E1"
            stroke="#FFFFFF"
            strokeWidth="1.3"
          />
          <circle cx="13.5" cy="13.5" r="1" fill="#FFFFFF" />
          <circle cx="18.2" cy="13.5" r="1" fill="#FFFFFF" />
        </svg>
      );

    case "mysql":
      return (
        <Image
          src="/images/tech/mysql.png"
          alt=""
          width={24}
          height={24}
          unoptimized
          aria-hidden="true"
          className={cn("rounded-md bg-white object-contain p-0.5", className)}
        />
      );

    case "supabase":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path
            d="M17.5 24.8C16.9 25.5 15.8 25.1 15.8 24.2V17H22.2C23.3 17 23.9 18.3 23.2 19.1L17.5 24.8Z"
            fill="#3ECF8E"
          />
          <path
            d="M14.5 7.2C15.1 6.5 16.2 6.9 16.2 7.8V15H9.8C8.7 15 8.1 13.7 8.8 12.9L14.5 7.2Z"
            fill="#3ECF8E"
            opacity="0.75"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#ffa000" d="M17.474 103.276 33.229 2.462a2.91 2.91 0 0 1 5.44-.924l16.294 30.39 6.494-12.366a2.91 2.91 0 0 1 5.15 0l43.97 83.714H17.474Z" />
          <path fill="#f57c00" d="M71.903 64.005 54.955 31.913l-37.481 71.363Z" />
          <path fill="#ffca28" d="M110.577 103.276 98.51 28.604a2.913 2.913 0 0 0-1.984-2.286 2.906 2.906 0 0 0-2.94.714l-76.112 76.243 42.115 23.618a8.728 8.728 0 0 0 8.51 0l42.478-23.618Z" />
          <path fill="#fff" fillOpacity=".2" d="M98.51 28.604a2.913 2.913 0 0 0-1.984-2.286 2.906 2.906 0 0 0-2.94.713L78.479 42.178 66.6 19.562a2.91 2.91 0 0 0-5.15 0l-6.494 12.365L38.662 1.538A2.91 2.91 0 0 0 35.605.044a2.907 2.907 0 0 0-2.384 2.425L17.474 103.276h-.051l.05.058.415.204 75.676-75.764a2.91 2.91 0 0 1 4.932 1.571l11.965 74.003.116-.073L98.51 28.603Zm-80.898 74.534L33.228 3.182A2.91 2.91 0 0 1 35.613.756a2.911 2.911 0 0 1 3.057 1.495l16.292 30.39 6.495-12.366a2.91 2.91 0 0 1 5.15 0L78.245 42.41 17.61 103.138Z" />
          <path fill="#a52714" d="M68.099 126.18a8.728 8.728 0 0 1-8.51 0l-42.015-23.55-.102.647 42.115 23.61a8.728 8.728 0 0 0 8.51 0l42.48-23.61-.11-.67-42.37 23.575z" opacity=".2" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F291A" />
          <path d="M16 6.5C16 6.5 21.5 11.2 21.5 17.5C21.5 21.8 18 24.4 16 25.5C14 24.4 10.5 21.8 10.5 17.5C10.5 11.2 16 6.5 16 6.5Z" fill="#47A248" />
          <path d="M16 6.5V25.5C18 24.4 21.5 21.8 21.5 17.5C21.5 11.2 16 6.5 16 6.5Z" fill="#3B873E" />
          <path d="M16 23V27" stroke="#A6A385" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1E1B4B" />
          <path
            d="M16 6C16 11.5 20.5 16 26 16C20.5 16 16 20.5 16 26C16 20.5 11.5 16 6 16C11.5 16 16 11.5 16 6Z"
            fill="url(#gemini-grad)"
          />
          <defs>
            <linearGradient id="gemini-grad" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "paddleocr":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0A3347" />
          <rect x="8" y="8" width="16" height="16" rx="3" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M11.5 12.5H20.5M11.5 16H18M11.5 19.5H15.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 16H25" stroke="#22D3EE" strokeWidth="1.4" strokeDasharray="2 2" />
        </svg>
      );

    case "unity":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#FFFFFF" d="m63.991 128 51.702-29.855-19.817-11.461-20.26 11.704a1.151 1.151 0 0 1-1.125-.009 1.145 1.145 0 0 1-.568-.975V69.608c0-.819.424-1.56 1.133-1.968L99.13 53.737a1.119 1.119 0 0 1 1.124.009c.352.195.572.564.576.966V78.11l19.83 11.454V29.855L63.99 62.566Zm0 0" />
          <path fill="#A1A1AA" d="m52.397 98.401-20.27-11.718-19.832 11.46L63.991 128V62.566L7.34 29.854V89.56l19.825-11.45V54.714c.009-.401.225-.77.572-.966a1.13 1.13 0 0 1 1.13-.009L52.953 67.64a2.275 2.275 0 0 1 1.133 1.97v27.8a1.156 1.156 0 0 1-.565.98 1.131 1.131 0 0 1-1.124.012" />
          <path fill="#D4D4D8" d="M68.959 0v22.9L89.22 34.597c.348.203.555.576.555.984 0 .403-.212.772-.555.975L65.137 50.468a2.302 2.302 0 0 1-2.27 0L38.791 36.556a1.122 1.122 0 0 1-.56-.975 1.127 1.127 0 0 1 .56-.984L59.048 22.9V0L7.339 29.855l56.652 32.711 56.665-32.71Zm0 0" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect x="16" y="3.5" width="17.6" height="17.6" rx="3" transform="rotate(45 16 3.5)" fill="#F05032" />
          <path d="M13 10.5L19 16.5M15.5 13V20.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15.5" cy="13" r="1.9" fill="#FFFFFF" />
          <circle cx="15.5" cy="20.5" r="1.9" fill="#FFFFFF" />
          <circle cx="19.5" cy="16.5" r="1.9" fill="#FFFFFF" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <circle cx="16" cy="16" r="14.5" fill="#18181B" stroke="#3F3F46" strokeWidth="1" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 7.5C11.3 7.5 7.5 11.3 7.5 16C7.5 19.8 9.9 22.9 13.3 24.1C13.7 24.2 13.9 23.9 13.9 23.7V22C11.5 22.5 11 20.9 11 20.9C10.6 19.9 10 19.6 10 19.6C9.2 19.1 10.1 19.1 10.1 19.1C11 19.2 11.5 20 11.5 20C12.3 21.3 13.5 20.9 14 20.7C14.1 20.1 14.3 19.7 14.6 19.5C12.7 19.3 10.7 18.6 10.7 15.4C10.7 14.5 11 13.8 11.5 13.2C11.4 13 11.1 12.1 11.6 11C11.6 11 12.3 10.8 13.9 11.9C14.6 11.7 15.3 11.6 16 11.6C16.7 11.6 17.4 11.7 18.1 11.9C19.7 10.8 20.4 11 20.4 11C20.9 12.1 20.6 13 20.5 13.2C21 13.8 21.3 14.5 21.3 15.4C21.3 18.6 19.3 19.3 17.4 19.5C17.7 19.8 18 20.4 18 21.2V23.7C18 23.9 18.2 24.2 18.6 24.1C22 22.9 24.5 19.8 24.5 16C24.5 11.3 20.7 7.5 16 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <mask id="vscode-a" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }}>
            <path fill="#fff" fillRule="evenodd" d="M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z" clipRule="evenodd" />
          </mask>
          <g mask="url(#vscode-a)">
            <path fill="#0065A9" d="M123.471 13.82 97.097 1.12A7.973 7.973 0 0 0 88 2.668L1.662 81.387a5.333 5.333 0 0 0 .006 7.887l7.052 6.411a5.333 5.333 0 0 0 6.811.303l103.971-78.875c3.488-2.646 8.498-.158 8.498 4.22v-.306a8.001 8.001 0 0 0-4.529-7.208Z" />
            <g filter="url(#vscode-b)">
              <path fill="#007ACC" d="m123.471 114.181-26.374 12.698A7.973 7.973 0 0 1 88 125.333L1.662 46.613a5.333 5.333 0 0 1 .006-7.887l7.052-6.411a5.333 5.333 0 0 1 6.811-.303l103.971 78.874c3.488 2.647 8.498.159 8.498-4.219v.306a8.001 8.001 0 0 1-4.529 7.208Z" />
            </g>
            <g filter="url(#vscode-c)">
              <path fill="#1F9CF0" d="M97.098 126.882A7.977 7.977 0 0 1 88 125.333c2.952 2.952 8 .861 8-3.314V5.98c0-4.175-5.048-6.266-8-3.313a7.977 7.977 0 0 1 9.098-1.549L123.467 13.8A8 8 0 0 1 128 21.01v85.982a8 8 0 0 1-4.533 7.21l-26.369 12.681Z" />
            </g>
            <path fill="url(#vscode-d)" fillRule="evenodd" d="M90.69 127.126a7.968 7.968 0 0 0 6.349-.244l26.353-12.681a8 8 0 0 0 4.53-7.21V21.009a8 8 0 0 0-4.53-7.21L97.039 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026-21.974-16.68a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.336 5.336 0 0 0-.006 7.888L20.718 64 1.662 81.386a5.335 5.335 0 0 0 .006 7.888l7.048 6.411a5.328 5.328 0 0 0 6.807.303l21.975-16.681 50.45 46.026a7.959 7.959 0 0 0 2.742 1.793Zm5.252-92.184L57.662 64l38.28 29.057V34.943Z" clipRule="evenodd" opacity="0.25" style={{ mixBlendMode: "overlay" }} />
          </g>
          <defs>
            <filter id="vscode-b" width="144.744" height="113.408" x="-8.41115" y="22.5944" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset />
              <feGaussianBlur stdDeviation="4.16667" />
              <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="overlay" result="effect1_dropShadow_1_36" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_36" result="shape" />
            </filter>
            <filter id="vscode-c" width="56.6667" height="144.007" x="79.6667" y="-8.0035" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset />
              <feGaussianBlur stdDeviation="4.16667" />
              <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="overlay" result="effect1_dropShadow_1_36" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_36" result="shape" />
            </filter>
            <linearGradient id="vscode-d" x1="63.9222" x2="63.9222" y1="0.329902" y2="127.67" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "ml":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1E1B4B" />
          <path d="M10 11L16 16M10 21L16 16M22 11L16 16M22 21L16 16M10 11V21M22 11V21" stroke="#818CF8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10" cy="11" r="2.2" fill="#38BDF8" />
          <circle cx="10" cy="21" r="2.2" fill="#38BDF8" />
          <circle cx="16" cy="16" r="2.6" fill="#C084FC" />
          <circle cx="22" cy="11" r="2.2" fill="#38BDF8" />
          <circle cx="22" cy="21" r="2.2" fill="#38BDF8" />
        </svg>
      );

    case "iotsensors":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0C2438" />
          <circle cx="16" cy="19" r="2.5" fill="#38BDF8" />
          <path d="M16 21.5V25.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11.8 15.2C14.1 12.9 17.9 12.9 20.2 15.2" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8.5 12C12.6 7.9 19.4 7.9 23.5 12" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "googleoauth":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <circle cx="16" cy="16" r="14.5" fill="#FFFFFF" />
          <path d="M24.2 16.2C24.2 15.5 24.1 14.9 24 14.3H16V17.7H20.6C20.4 18.8 19.8 19.7 18.8 20.3V22.5H21.7C23.3 21 24.2 18.8 24.2 16.2Z" fill="#4285F4" />
          <path d="M16 24.5C18.3 24.5 20.2 23.7 21.7 22.5L18.8 20.3C18 20.8 17.1 21.1 16 21.1C13.8 21.1 11.9 19.6 11.2 17.6H8.3V19.9C9.7 22.7 12.6 24.5 16 24.5Z" fill="#34A853" />
          <path d="M11.2 17.6C11 17.1 10.9 16.6 10.9 16C10.9 15.4 11 14.9 11.2 14.4V12.1H8.3C7.7 13.3 7.4 14.6 7.4 16C7.4 17.4 7.7 18.7 8.3 19.9L11.2 17.6Z" fill="#FBBC05" />
          <path d="M16 10.9C17.3 10.9 18.4 11.3 19.3 12.2L21.8 9.7C20.2 8.3 18.3 7.5 16 7.5C12.6 7.5 9.7 9.3 8.3 12.1L11.2 14.4C11.9 12.4 13.8 10.9 16 10.9Z" fill="#EA4335" />
        </svg>
      );

    case "paypal":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#001C64" />
          <path d="M11.5 23.5H9.2L11.3 9.5H16.8C19.6 9.5 21.2 10.9 20.8 13.5C20.3 16.4 18.2 17.9 15.3 17.9H13.4L12.5 23.5H11.5Z" fill="#0070E0" />
          <path d="M14.2 24.5H12.2L14 12.5H18.9C21.3 12.5 22.8 13.7 22.4 16C22 18.6 20 20 17.4 20H15.8L15.1 24.5H14.2Z" fill="#00CF92" opacity="0.9" />
        </svg>
      );

    case "sql":
      return (
        <Image
          src="/images/tech/sql.png"
          alt=""
          width={24}
          height={24}
          unoptimized
          aria-hidden="true"
          className={cn("rounded-md bg-white object-contain p-0.5", className)}
        />
      );

    case "r":
      return (
        <Image
          src="/images/tech/r.png"
          alt=""
          width={24}
          height={24}
          unoptimized
          aria-hidden="true"
          className={cn("object-contain", className)}
        />
      );

    case "cpp":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#00599c" d="M118.766 95.82c.89-1.543 1.441-3.28 1.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32 31.94Zm0 0" />
          <path fill="#004482" d="m68.36 126.586 46.933-27.094c1.352-.781 2.582-2.129 3.473-3.672l-55.32-31.94L8.12 95.82c.89 1.543 2.121 2.89 3.473 3.672l46.933 27.094c2.703 1.562 7.13 1.562 9.832 0Zm0 0" />
          <path fill="#659ad2" d="M118.766 31.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359 1.172c-2.703-1.563-7.129-1.563-9.832 0L11.594 28.27C8.89 29.828 6.68 33.66 6.68 36.78v54.196c0 1.562.55 3.3 1.441 4.843L63.445 63.88Zm0 0" />
          <path fill="#fff" d="M63.445 26.035c-20.867 0-37.843 16.977-37.843 37.844s16.976 37.844 37.843 37.844c13.465 0 26.024-7.247 32.77-18.91L79.84 73.335c-3.38 5.84-9.66 9.465-16.395 9.465-10.433 0-18.922-8.488-18.922-18.922 0-10.434 8.49-18.922 18.922-18.922 6.73 0 13.017 3.629 16.39 9.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88 57.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766 0v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z" />
        </svg>
      );

    case "mariadb":
      return (
        <Image
          src="/images/tech/mariadb.png"
          alt=""
          width={24}
          height={24}
          unoptimized
          aria-hidden="true"
          className={cn("rounded-md bg-white object-contain p-0.5", className)}
        />
      );

    case "firestore":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1F2937" />
          <path d="M16 7L24 11L16 15L8 11L16 7Z" fill="#FFCA28" />
          <path d="M8 16L16 20L24 16" stroke="#FFA000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 21L16 25L24 21" stroke="#F57C00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "realtimedb":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#ffa000" d="M17.474 103.276 33.229 2.462a2.91 2.91 0 0 1 5.44-.924l16.294 30.39 6.494-12.366a2.91 2.91 0 0 1 5.15 0l43.97 83.714H17.474Z" />
          <path fill="#f57c00" d="M71.903 64.005 54.955 31.913l-37.481 71.363Z" />
          <path fill="#ffca28" d="M110.577 103.276 98.51 28.604a2.913 2.913 0 0 0-1.984-2.286 2.906 2.906 0 0 0-2.94.714l-76.112 76.243 42.115 23.618a8.728 8.728 0 0 0 8.51 0l42.478-23.618Z" />
          <circle cx="102" cy="24" r="14" fill="#22C55E" stroke="#18181B" strokeWidth="5" />
        </svg>
      );

    case "androidstudio":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#073042" d="M51.3 17.7H23.2C17.6 17.7 13 22.3 13 28c-.2 5.5 4.2 10.1 9.7 10.3h28.9l-.3-20.6z" />
          <path fill="#4285F4" d="M115 109.3H23.2c-5.7 0-10.2-4.6-10.2-10.3V27.9c0 5.7 4.6 10.3 10.2 10.4h76.9s15-1.3 15 10v61z" />
          <path fill="#3870B2" d="M72.2 72.9C76.3 69.8 77.1 64 74 60c-1.7-2.2-4.3-3.6-7.1-3.7h.3c.5-.1 1.1-.1 1.6 0v-5.7c0-.7-.3-1.3-.9-1.6-.9-.5-2-.2-2.5.7-.2.3-.3.6-.2 1v5.8c-5 .8-8.5 5.5-7.7 10.6v.1c.4 2.4 1.7 4.6 3.7 6l-16.9 36.2h11l7.8-16.6c.9-2 3.3-2.9 5.4-1.9.8.4 1.5 1.1 1.9 1.9l8.1 16.6h11.2L72.2 72.9zm-5.7-1.6c-3.2 0-5.7-2.6-5.7-5.8 0-3.2 2.6-5.7 5.8-5.6 1.5 0 2.8.6 3.9 1.6 2.3 2.2 2.3 5.8.1 8.1-1 1-2.5 1.7-4.1 1.7z" />
          <path fill="#FFF" d="M45.2 22.7h39.4v7.2H45.2v-7.2z" />
          <path fill="#073042" d="M63.5 59.8c3.1 0 5.7 2.6 5.6 5.8 0 3.1-2.6 5.7-5.8 5.6-3.1 0-5.6-2.6-5.6-5.7 0-1.5.6-2.9 1.7-4s2.6-1.7 4.1-1.7zm2.2-3.3v-6c0-.7-.3-1.3-.9-1.6-.9-.5-2-.2-2.5.7-.2.3-.3.6-.2 1v5.8c-5 .8-8.5 5.5-7.7 10.6v.1c.4 2.4 1.7 4.6 3.7 6l-21.3 45.7c-.8 1.6-.7 3.6.4 5.1 1.6 2.3 4.7 2.9 7 1.3.8-.5 1.4-1.3 1.8-2.1l14.2-30.4c.9-2 3.3-2.9 5.4-1.9.8.4 1.5 1.1 1.9 1.9L82 122.8c1.2 2.5 4.2 3.5 6.7 2.3 2.5-1.2 3.5-4.2 2.3-6.7L69.1 72.9c4-3.2 4.7-9.1 1.5-13.1-1.2-1.6-2.9-2.7-4.9-3.3" />
          <path fill="#3DDC84" d="M78.8 29.1c-1.5 0-2.7-1.1-2.7-2.6 0-.7.3-1.5.8-2 1.1-1 2.7-1 3.8 0 .5.5.8 1.2.8 1.9-.1 1.5-1.2 2.6-2.7 2.7M49.2 29c-1.5 0-2.7-1.2-2.7-2.6 0-.7.3-1.4.8-1.9.9-1.1 2.6-1.3 3.7-.4h.1c1.1 1 1.2 2.7.2 3.8l-.3.4c-.5.5-1.2.8-1.9.8m30.5-16.2l5.3-9.2c.3-.5.1-1.1-.3-1.5-.5-.2-1-.1-1.3.3L77.8 12C69 8.1 59 8.1 50.3 12l-5.4-9.4c-.2-.3-.6-.6-1-.6s-.8.2-1 .6c-.2.3-.2.8 0 1.1l5.4 9.2C38.9 18 32.8 27.6 31.9 38.2h64.2c-.8-10.7-7-20.2-16.4-25.3" />
          <path fill="#073042" d="M105.6 58.1h-4.2c-.2.1-.4.3-.4.6v66.5c0 .3.2.5.5.5h4.4c5.1 0 9.2-4.2 9.2-9.2V48.8c0 5.1-4.1 9.2-9.2 9.2h-.3z" />
        </svg>
      );

    case "eclipse":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="eclipse-a" gradientUnits="userSpaceOnUse" x1=".5" y1="10.894" x2=".5" y2="-1.595" gradientTransform="matrix(76.53125 0 0 6.78125 32.176 54.11)">
              <stop offset=".303" stopColor="#473788" />
              <stop offset=".872" stopColor="#2c2255" />
            </linearGradient>
            <linearGradient id="eclipse-b" gradientUnits="userSpaceOnUse" x1=".5" y1="8.965" x2=".5" y2="-3.524" gradientTransform="matrix(76.53125 0 0 6.78125 32.176 67.191)">
              <stop offset=".303" stopColor="#473788" />
              <stop offset=".872" stopColor="#2c2255" />
            </linearGradient>
            <linearGradient id="eclipse-c" gradientUnits="userSpaceOnUse" x1=".5" y1="2.152" x2=".5" y2="-1.667" gradientTransform="matrix(69.61719 0 0 22.17969 35.633 80.27)">
              <stop offset=".303" stopColor="#473788" />
              <stop offset=".863" stopColor="#2c2255" />
            </linearGradient>
          </defs>
          <path fill="#2c2255" d="M35.633 80.27H16.375c2.55 8.75 7.281 16.59 14.21 23.515 11.044 11.047 24.325 16.563 39.852 16.563 3.106 0 6.114-.23 9.036-.672 11.699-1.766 21.941-7.055 30.715-15.89 6.972-6.927 11.738-14.766 14.308-23.516ZM25.016 54.113H14.953a58.89 58.89 0 0 0-.734 6.782h112.445a58.833 58.833 0 0 0-.738-6.782M14.219 67.191a59.14 59.14 0 0 0 .734 6.782H125.93c.375-2.246.62-4.508.738-6.782M124.5 47.812c-2.57-8.769-7.336-16.648-14.313-23.624-8.75-8.754-18.964-14.004-30.624-15.77a60.963 60.963 0 0 0-9.122-.684c-15.53 0-28.812 5.489-39.855 16.453-6.93 6.977-11.668 14.856-14.215 23.625" />
          <path fill="#f7941e" d="M10.875 64.043c0-29.703 22.309-54.383 51.332-58.723-.719-.027-1.445-.058-2.172-.058-32.566.004-58.969 26.32-58.969 58.781 0 32.465 26.403 58.781 58.97 58.781.73 0 1.452-.027 2.175-.054-29.027-4.34-51.336-29.02-51.336-58.727Zm0 0" />
          <path fill="url(#eclipse-a)" d="M108.707 60.89a38.413 38.413 0 0 0-1.164-6.78H33.34a38.413 38.413 0 0 0-1.164 6.78Zm0 0" />
          <path fill="url(#eclipse-b)" d="M108.707 67.191H32.176c.183 2.29.574 4.559 1.164 6.782h74.203a38.45 38.45 0 0 0 1.164-6.782Zm0 0" />
          <path fill="url(#eclipse-c)" d="M70.441 102.45c15.41 0 28.696-9.083 34.809-22.18H35.633c6.117 13.097 19.398 22.18 34.808 22.18Zm0 0" />
          <path fill="#fff" d="M26.504 67.191h100.082a55.61 55.61 0 0 0 .082-3.027c0-1.098-.04-2.187-.102-3.273H14.22a60.68 60.68 0 0 0-.102 3.273c0 1.016.031 2.023.082 3.027Zm8.906-19.379H16.371c-.625 2.051-1.031 4.157-1.418 6.301H125.57a55.385 55.385 0 0 0-1.515-6.3m-5.72 26.16H14.954c.375 2.14.805 4.246 1.422 6.297h108.05a56.053 56.053 0 0 0 1.49-6.297Zm0 0" />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path d="M12.5 6.5H16V13H12.5C10.7 13 9.2 11.5 9.2 9.75C9.2 8 10.7 6.5 12.5 6.5Z" fill="#F24E1E" />
          <path d="M16 6.5H19.5C21.3 6.5 22.8 8 22.8 9.75C22.8 11.5 21.3 13 19.5 13H16V6.5Z" fill="#FF7262" />
          <path d="M12.5 13H16V19.5H12.5C10.7 19.5 9.2 18 9.2 16.25C9.2 14.5 10.7 13 12.5 13Z" fill="#A259FF" />
          <circle cx="19.4" cy="16.25" r="3.25" fill="#1ABCFE" />
          <path d="M12.5 19.5H16V22.75C16 24.5 14.5 26 12.75 26C10.8 26 9.2 24.5 9.2 22.75C9.2 21 10.7 19.5 12.5 19.5Z" fill="#0ACF83" />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="6" fill="#09090B" />
          <g transform="translate(3.5 3.5) scale(0.71)">
            <path d="m12 1.608 12 20.784H0Z" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <circle cx="64" cy="64" r="63" fill="#FFFFFF" />
          <g fill="#00c4cc">
            <path d="M59.39.152c-.484.051-1.995.23-3.328.387-5.374.613-11.468 2.227-16.816 4.48C19.891 13.106 5.324 30.849 1.305 51.2.359 56.04.129 58.418.129 64c0 7.195.715 12.16 2.61 18.434 6.195 20.53 22.323 36.632 42.906 42.851 6.195 1.871 11.187 2.586 18.355 2.586 7.195 0 12.16-.715 18.434-2.61 20.53-6.195 36.632-22.323 42.851-42.906 1.871-6.195 2.586-11.187 2.586-18.355 0-3.047-.152-6.527-.332-7.809-2.074-14.796-8.168-27.238-18.328-37.402C99.07 8.703 86.68 2.586 72.19.512c-1.996-.282-11.238-.54-12.8-.36zm-20.863 40.32c1.36.41 1.996.794 2.918 1.715 1.793 1.82 2.203 2.817 2.203 5.555 0 2.051-.078 2.434-.691 3.508-1.18 1.996-3.918 3.84-5.812 3.89-1.333.028-1.278-.562.18-2.097 1.945-2.023 2.226-2.79 2.226-5.813-.024-2.917-.383-3.914-1.739-4.734-1.128-.691-2.355-.64-4.148.203-4.66 2.23-9.703 9.653-11.672 17.258-2.613 10.137 2.02 18.25 9.649 16.867 2.226-.41 6.425-2.558 8.246-4.25 1.508-1.379 1.508-1.406 1.66-3.12.336-3.587 2.867-7.169 6.25-8.833 1.558-.77 1.945-.844 4.043-.844 1.996 0 2.457.102 3.43.637 3.097 1.77 2.457 5.89-.895 5.89-1.945 0-2.945-1-1.535-1.534 1.383-.512.867-2.434-.742-2.868-1.895-.488-4.047.793-5.403 3.25-1.64 2.97-1.715 6.504-.156 8.114 1.512 1.613 3.406.336 4.867-3.329.766-1.867 1.867-2.867 3.149-2.867 1.125 0 1.332.692.843 2.793-.718 3.25-.23 4.094 1.793 3.098.664-.309 1.766-1.023 2.43-1.535l1.254-1 .848-4.43c.922-4.965 1.277-5.633 3.172-5.988 1.82-.336 2.23.562 1.562 3.402l-.36 1.59 1.333-1.36c3.148-3.226 7.015-4.812 8.347-3.48.715.715.637 1.613-.386 4.785-.485 1.512-1.153 3.895-1.457 5.25-.461 2.047-.489 2.535-.23 2.868.82.972 3.327-.028 5.554-2.204l1.305-1.277.156-2.844c.152-3.277.457-4.453 1.328-5.504.82-.972 2.305-1.687 3.098-1.484.793.207.793.973.078 3.227-1 3.097-.895 10.238.129 10.238.41 0 2.507-2.2 3.84-4.043l.996-1.36-.793-.816c-1.383-1.46-1.715-2.406-1.715-4.789 0-1.738.129-2.379.562-3.227.719-1.328 1.844-2.3 3.176-2.687 1.406-.434 3.148.281 3.863 1.562.719 1.305.54 4.223-.383 6.223l-.664 1.457h.895c1.23 0 1.715-.305 3.918-2.379 1.152-1.101 2.484-2.05 3.48-2.511 3.918-1.84 8.528-.895 9.293 1.921.64 2.254-.765 3.84-3.226 3.66-1.766-.128-2.098-.59-1.074-1.456 1.843-1.54 0-3.508-2.637-2.793-1.434.386-3.047 1.996-3.89 3.867-1.692 3.738-.794 8.14 1.636 8.14.973 0 2.691-1.921 3.355-3.789.793-2.152 2.457-3.507 3.711-3.02.692.255.743.946.309 3.122-.488 2.383-.563 4.61-.18 5.633.153.382.614 1.101 1.051 1.586.816.921.844 1.254.152 1.691-.332.23-.77.129-1.843-.46-1.485-.77-2.766-2.153-3.227-3.458l-.281-.766-1.024.766c-.59.41-1.511.871-2.047 1.023-2.125.563-4.738-.894-5.964-3.351-.489-.95-.641-3.738-.282-4.813.204-.59.204-.59-.617-.18-.433.231-1.355.485-2.07.563-1.18.13-1.36.258-2.535 1.742-1.664 2.07-4.61 4.864-5.813 5.454-2.558 1.277-3.402.918-4.07-1.72l-.461-1.765-1.102.973c-1.406 1.23-4.222 2.715-5.836 3.074-1.535.332-3.175-.156-3.84-1.18-.995-1.535-.663-4.785.922-9.164 1.176-3.25.333-3.3-2.636-.203-2.203 2.328-3.149 3.992-3.762 6.578-.64 2.688-1.41 3.66-3.148 4.07-1.051.231-1.54-.41-1.332-1.816l.152-1.129-.973.668c-1.383.946-3.125 1.817-4.328 2.149-1.203.332-2.789-.024-3.172-.692-.691-1.175-.691-1.175-1.765-.332-2.332 1.895-5.66 1.356-7.348-1.152l-.54-.793-1.687 1.562c-4.867 4.454-10.957 6.45-15.464 5.067-5.735-1.738-8.907-6.656-8.856-13.746.024-7.117 3.172-14.617 8.473-20.172 2.996-3.125 5.812-4.969 8.68-5.66 2.07-.512 3.328-.485 5.296.129zm0 0" />
            <path d="M90.418 58.676c-.563.562-.356 2.816.36 4.25.359.742.742 1.332.87 1.332.102 0 .332-.59.512-1.309.64-2.66-.512-5.504-1.742-4.273zm0 0" />
          </g>
        </svg>
      );

    case "googledrive":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path d="M12.5 7.5H19.5L25.5 18H18.5L12.5 7.5Z" fill="#FBBC05" />
          <path d="M12.5 7.5L6.5 18L10 24L16 13.5L12.5 7.5Z" fill="#0F9D58" />
          <path d="M10 24H22L25.5 18H13.5L10 24Z" fill="#4285F4" />
        </svg>
      );

    case "googledocs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#172554" />
          <path d="M9.5 6.5H18.5L22.5 10.5V25.5H9.5V6.5Z" fill="#4285F4" />
          <path d="M18.5 6.5V10.5H22.5L18.5 6.5Z" fill="#A5C8FF" />
          <path d="M12.5 14H19.5M12.5 17.5H19.5M12.5 21H17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "gmail":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#FFFFFF" />
          <path d="M7 12V22.5H10.5V15L16 19L21.5 15V22.5H25V12C25 10.5 23.3 9.7 22.1 10.6L16 15L9.9 10.6C8.7 9.7 7 10.5 7 12Z" fill="#EA4335" />
          <path d="M7 12V22.5H10.5V15L7 12Z" fill="#4285F4" />
          <path d="M25 12V22.5H21.5V15L25 12Z" fill="#34A853" />
          <path d="M21.5 15L25 12C25 10.5 23.3 9.7 22.1 10.6L21.5 11.1V15Z" fill="#FBBC05" />
        </svg>
      );

    case "xampp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            fill="#FB7A24"
            d="M16.792,11.923c0.113,0.043,0.226,0.079,0.334,0.128c0.45,0.203,0.715,0.553,0.748,1.044 c0.041,0.634,0.044,1.271,0.002,1.905c-0.049,0.732-0.725,1.292-1.483,1.271c-0.735-0.021-1.369-0.62-1.397-1.341 c-0.017-0.441-0.003-0.884-0.006-1.326c-0.001-0.239-0.003-0.242-0.245-0.243c-1.363-0.001-2.726,0.008-4.089-0.003 c-0.888-0.007-1.421,0.482-1.471,1.46c-0.019,0.38-0.1,0.727-0.357,1.018c-0.397,0.451-0.898,0.601-1.472,0.466 c-0.554-0.131-0.867-0.522-1.035-1.048c-0.117-0.367-0.056-0.737,0.012-1.094c0.341-1.797,1.366-3.006,3.125-3.555 c0.357-0.112,0.731-0.166,1.105-0.166c0.94,0.001,1.881,0.001,2.821-0.001c0.128,0,0.257-0.012,0.385-0.021 c0.702-0.051,1.166-0.511,1.22-1.352c0.004-0.064,0-0.129,0.001-0.193c0.011-0.788,0.605-1.396,1.393-1.425 c0.787-0.029,1.438,0.527,1.493,1.318c0.076,1.083-0.265,2.046-0.913,2.907C16.903,11.751,16.819,11.816,16.792,11.923z M8.249,10.436c-0.258-0.008-0.571,0.018-0.882-0.035c-0.536-0.09-0.876-0.39-1.02-0.916C6.19,8.912,6.25,8.388,6.698,7.96 C7.154,7.526,7.694,7.4,8.285,7.645c0.52,0.216,0.859,0.731,0.89,1.293C9.2,9.382,9.178,9.828,9.182,10.272 c0.001,0.116-0.043,0.167-0.161,0.165C8.781,10.434,8.542,10.436,8.249,10.436z M21.682,0H2.318C1.102,0,0.116,0.986,0.116,2.202 v19.317c0,1.37,1.111,2.481,2.481,2.481h18.807c1.37,0,2.481-1.111,2.481-2.481V2.202C23.884,0.986,22.898,0,21.682,0z M20.125,12.473c0.519,0.804,0.733,1.69,0.677,2.657c-0.108,1.886-1.413,3.474-3.25,3.916c-2.585,0.623-4.566-0.923-5.233-2.794 c-0.109-0.304-0.16-0.622-0.224-0.985c-0.068,0.414-0.115,0.789-0.264,1.134c-0.697,1.617-1.884,2.603-3.665,2.799 c-2.104,0.232-4.048-1.067-4.632-3.084c-0.25-0.863-0.175-1.747-0.068-2.625c0.08-0.653,0.321-1.268,0.632-1.848 c0.057-0.106,0.057-0.184-0.01-0.285c-0.561-0.845-0.779-1.777-0.7-2.784C3.43,8.035,3.56,7.52,3.805,7.038 C4.52,5.626,6.09,4.427,8.193,4.626c1.849,0.175,3.562,1.77,3.83,3.564c0.013,0.09,0.039,0.178,0.068,0.311 c0.044-0.241,0.076-0.439,0.118-0.636c0.344-1.63,1.94-3.335,4.201-3.357c2.292-0.021,3.99,1.776,4.31,3.446 c0.17,0.888,0.089,1.776-0.103,2.663c-0.112,0.517-0.31,1.008-0.524,1.492C20.034,12.245,20.043,12.345,20.125,12.473z"
          />
        </svg>
      );

    case "weka":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#134E4A" />
          <path d="M8.5 18.5C9.5 12.5 14 9.5 18.5 10.5C21 11 23 13 24.5 14.5L21 16C20 19.5 16.5 22.5 11.5 22.5L8.5 18.5Z" fill="#2DD4BF" />
          <circle cx="19" cy="13.5" r="1.2" fill="#0F172A" />
        </svg>
      );

    case "rapidminer":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path d="M16 7L24 11.5V20.5L16 25L8 20.5V11.5L16 7Z" stroke="#F97316" strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3.5" fill="#F97316" />
        </svg>
      );

    case "virtualbox":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect width="24" height="24" rx="5" fill="#2F61B4" />
          <g transform="translate(2.5 2.5) scale(0.79)">
            <path
              fill="#FFFFFF"
              d="M0 1.758 5.182 20c.129.455.25.691.421.945.063.092.13.179.202.264.173.204.37.378.59.525.243.163.49.286.763.371.324.1.61.137.99.137h4.327l1.918-6.615h6.798v3.699a.11.11 0 0 1-.109.11h-4.88l-.813 2.806h5.654a2.92 2.92 0 0 0 1.95-.725A2.903 2.903 0 0 0 24 19.285v-6.47H12.28l-1.919 6.614H7.937L3.715 4.564h2.922l1.546 5.444H11.1l-2.343-8.25zm15.496 0-2.4 8.25H24v-5.29a2.962 2.962 0 0 0-1.825-2.741 3.044 3.044 0 0 0-1.129-.22zm2.11 2.806h3.476a.11.11 0 0 1 .11.112V7.2h-4.354z"
            />
          </g>
        </svg>
      );

    case "kalilinux":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path fill="#2777ff" d="M68.15 31.699s-10.512-.7-28.411 4.901c-18.242 5.708-28.587 13.798-28.587 13.798s27.188-15.18 57.876-16.043zm39.206 16.505 1.367-.09s-7.83-9.499-22.815-14.126c8.424 3.424 15.756 7.961 21.448 14.215zm2.237 3.946c.21-.364.888 1.158 1.403 1.797.022.128.058.205-.24.144-.026-.131-.069-.17-.069-.17s-.72-.428-.942-.732c-.22-.305-.26-.837-.152-1.039m18.39 45.218s1.662-19.081-28.317-23.48a97.5 97.5 0 0 0-13.465-1c-24.029.318-24.905-27.713-6.798-29.128 7.503-.62 16.463 3.429 25.223 7.508-.033 1.088.012 2.055.727 2.948s3.46 1.867 4.336 2.37 3.687 2.29 5.409 4.531c.373-.698 3.491-2.728 3.491-2.728s-.747.016-2.485-.633c-1.738-.65-3.8-2.615-3.849-2.728-.048-.114-.08-.292.325-.374.309-.26-.39-1.104-.698-1.412-.309-.309-2.371-3.816-2.42-3.898-.049-.08-.065-.162-.211-.26-.455-.146-2.453.212-2.453.212s-3.072-1.51-4.13-4.762c.015.57-.527 1.192 0 2.5-1.603-.677-2.978-1.833-4.064-4.689-.646 1.625 0 2.658 0 2.658s-3.772-1.054-4.375-4.533c-.662 1.562 0 2.5 0 2.5s-6.15-3.208-16.367-3.254c-6.841-.628-8.265-12.662-7.631-14.688 0 0-9.867-5.2-29.29-7.497-19.424-2.298-35.353-.346-35.353-.346s34.4-1.651 61.96 9.506c.936 4.19 3.754 11.169 5.272 14.523-4.343 3.004-9.241 5.827-10.004 15.843s7.848 18.824 18.526 19.095c10.139.54 17.144.617 25.635 5.02 8.105 4.48 14.75 18.136 15.408 30.417.71-9.112-2.71-28.707-18.666-34.656 22.302 3.902 24.264 20.436 24.264 20.436zM67.624 30.202l-.802-2.588s-13.241-2.351-31.044-1.086C17.975 27.794 0 34.025 0 34.025s36.78-9.254 67.624-3.823" />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <rect width="128" height="128" rx="28" fill="#FFFFFF" />
          <path fill="#EA1B22" d="M55.387 66.469h8.333l-4.407-7.09-8.088 12.819h-3.681L57.382 56.8a2.324 2.324 0 011.931-.998c.765 0 1.478.363 1.892.972l9.876 15.424H67.4l-1.736-2.865h-8.438l-1.839-2.864zm38.235 2.864V55.958h-3.123v14.685c0 .402.156.791.454 1.089.298.298.7.466 1.141.466h14.244l1.841-2.865H93.622zm-51.677-2.397c3.033 0 5.496-2.449 5.496-5.482s-2.462-5.496-5.496-5.496H28.28v16.241h3.123V58.822h10.335c1.452 0 2.618 1.18 2.618 2.631s-1.167 2.631-2.618 2.631l-8.806-.013 9.324 8.127h4.538l-6.274-5.263h1.425zM9.059 72.198c-4.483 0-8.122-3.629-8.122-8.114s3.638-8.127 8.122-8.127h9.439c4.485 0 8.121 3.643 8.121 8.127s-3.636 8.114-8.121 8.114H9.059zm9.229-2.865a5.25 5.25 0 005.258-5.249 5.262 5.262 0 00-5.258-5.263H9.267a5.262 5.262 0 00-5.256 5.263 5.25 5.25 0 005.256 5.249h9.021zm59.314 2.865c-4.484 0-8.126-3.629-8.126-8.114s3.642-8.127 8.126-8.127h11.212l-1.829 2.864H77.81a5.267 5.267 0 00-5.264 5.263c0 2.903 2.36 5.249 5.264 5.249h11.263l-1.84 2.865h-9.631zm38.197-2.865a5.25 5.25 0 01-5.055-3.824h13.35l1.84-2.864h-15.19a5.266 5.266 0 015.055-3.824h9.163l1.854-2.864h-11.225c-4.484 0-8.126 3.643-8.126 8.127s3.642 8.114 8.126 8.114h9.631l1.841-2.865h-11.264" />
        </svg>
      );

    case "anaconda":
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="none">
          <path d="M59.3 127.602c-11.206-1.075-21.253-4.403-29.288-9.7l-1.688-1.113-.406-3.133c-.45-3.488-.922-9.035-.918-10.86v-1.19l5.242-.043c2.883-.024 6.117-.133 7.188-.25 1.699-.18 2.035-.149 2.652.238 5.715 3.586 14.445 5.965 21.871 5.957 11.899-.008 22.414-4.395 30.902-12.89 3.754-3.759 5.817-6.583 8.07-11.06 6.188-12.273 6.321-26.316.372-38.601-5.89-12.16-17.375-21.094-30.5-23.719-3.383-.68-8.043-1.039-10.828-.84l-2.27.165.574-.813c.32-.445 2.426-2.7 4.684-5.008l4.106-4.195-1.688-1.57C64.988 6.75 61.691 4 59.219 2.168L57.102.602l.796-.188C59.473.043 68.664.156 71.953.586c27.024 3.531 48.594 23.16 54.45 49.555 1.917 8.629 1.956 18.187.117 27.117-2.325 11.27-8.235 22.383-16.442 30.91A64.013 64.013 0 0169.906 127.5c-2.547.238-8.594.293-10.605.102zm-39.987-18.344c-3.622-3.617-8.516-9.492-8.184-9.824.062-.063 1.43.156 3.035.48 2.438.496 7.922 1.328 8.75 1.328.125 0 .23 1.035.234 2.352.004 2.156.23 5.246.618 8.437.109.899.07 1.266-.13 1.266-.156 0-2.105-1.817-4.323-4.04zM27 96.336c0-1.941.504-7.723.691-7.926.09-.094.852.738 1.696 1.852.84 1.117 2.746 3.23 4.234 4.695l2.703 2.672H27zm-4.945.887c-4.032-.496-12.22-2.07-12.871-2.473-.2-.125.039-1.094.84-3.41 1.058-3.047 3.554-9.035 3.945-9.453.097-.102 1.414.457 2.926 1.246 1.515.789 3.71 1.844 4.886 2.351l2.133.914-.148 1.102c-.34 2.57-.614 6.047-.618 7.898-.003 1.094-.09 1.973-.187 1.954-.102-.02-.508-.079-.906-.13zM4.527 86.852a68.035 68.035 0 01-3.082-10.657C.7 72.5.723 72.473 3.02 74.285c1.062.84 3.097 2.32 4.52 3.285 1.42.97 2.585 1.801 2.585 1.844 0 .047-.445 1.047-.988 2.219a109.642 109.642 0 00-2.075 4.906c-.597 1.523-1.164 2.86-1.265 2.965-.098.105-.668-1.09-1.27-2.652zm17.34-6.235c-1.851-.851-5.21-2.566-5.668-2.89-.094-.067 2.383-4.149 3.645-6.004l.988-1.457.172.726c1.105 4.625 1.77 6.977 2.457 8.688.45 1.12.805 2.035.793 2.035-.016-.004-1.09-.496-2.387-1.098zM9.25 73.38c-2.602-1.817-6.95-5.238-7.223-5.68-.257-.418 8.602-9.004 9.293-9.004.114 0 1.075 1.14 2.133 2.532 1.063 1.394 2.48 3.164 3.156 3.933.676.77 1.23 1.45 1.23 1.512 0 .062-.85 1.387-1.894 2.941-1.039 1.551-2.246 3.45-2.675 4.211-.43.762-.918 1.387-1.09 1.387-.168 0-1.489-.824-2.93-1.832zM.242 61.824c.035-3.027 1.055-9.922 2.055-13.883.992-3.921.797-3.894 2.598-.332.867 1.723 2.058 3.934 2.64 4.918l1.059 1.782-1.828 1.566c-1.004.86-2.883 2.605-4.176 3.875C1.297 61.023.242 61.957.242 61.824zm19.38-.793c-1.903-2.27-4.177-5.422-4.056-5.617.164-.266 2.973-2.172 5.258-3.57 1.531-.938 1.649-.973 1.496-.457-.562 1.925-1.36 5.972-1.582 8.02-.144 1.316-.285 2.421-.316 2.452-.031.032-.39-.343-.8-.828zm-8.364-12.07c-2.5-4.356-5.387-10.586-5.051-10.895.54-.504 9.703-3.07 12.41-3.476l1.055-.16.531 3.215c.29 1.77.777 4.253 1.086 5.523l.559 2.312-1.98 1.125c-1.09.622-3.177 1.926-4.634 2.899l-2.648 1.77zm14.805-9.977a161.737 161.737 0 01-.708-4.062l-.203-1.36 1.23-.144c.68-.078 2.532-.215 4.118-.3l2.887-.153-.989 1.055c-1.632 1.742-3.488 4.082-4.695 5.93l-1.137 1.737zm-16.16-8.816c1.648-2.793 6.855-9.422 8.62-10.98l.52-.461v10.132l-2.11.41c-1.835.356-5.757 1.313-7.152 1.743-.426.133-.418.062.121-.844zm14.73-8.176c.043-3.324.14-6.105.219-6.183.27-.274 11.554 1.972 11.98 2.382.04.04-.3 1.301-.754 2.809-.457 1.512-1.02 3.57-1.254 4.574l-.426 1.836-3.398.15c-1.871.082-4.086.222-4.922.312l-1.523.164zm16.105 4.942c0-.11.957-3.567 1.465-5.286l.477-1.609 2.945 1.211c3.902 1.605 3.813 1.547 2.941 1.91-2.035.856-5.39 2.48-6.421 3.117-1.094.672-1.407.817-1.407.657zm10.848-9.688c-.863-.433-2.723-1.254-4.133-1.824l-2.566-1.035.25-.715c.316-.906 3.847-7.985 4.508-9.04l.496-.792 1.507 1.015c1.973 1.336 5.598 4.047 6.793 5.086l.95.825-2.52 2.875c-1.383 1.578-2.785 3.214-3.117 3.632l-.602.766zm-15.79-5.578a145.584 145.584 0 00-4.698-1.117l-1.57-.324 2.124-1.262a82.044 82.044 0 013.86-2.133c1.855-.937 7.449-3.242 7.57-3.121.04.039-.39.984-.96 2.098-.567 1.113-1.458 3-1.977 4.195-.52 1.191-1.004 2.234-1.079 2.312-.074.079-1.546-.214-3.27-.648zm0 0" fill="#3eb049" />
        </svg>
      );
  }
}

const TECH_NAME_TO_ICON_KEY: Record<string, TechIconKey> = {
  typescript: "typescript",
  javascript: "javascript",
  react: "react",
  "react native": "reactnative",
  "next.js": "nextjs",
  "tailwind css": "tailwind",
  "framer motion": "framer",
  html: "html5",
  html5: "html5",
  css: "css3",
  css3: "css3",
  flutter: "flutter",
  dart: "dart",
  expo: "expo",
  "expo go": "expo",
  esp32: "esp32",
  "arduino ide": "arduino",
  "node.js": "nodejs",
  "express.js": "express",
  python: "python",
  php: "php",
  java: "java",
  "c#": "csharp",
  "c++": "cpp",
  sql: "sql",
  r: "r",
  postgresql: "postgresql",
  mysql: "mysql",
  mariadb: "mariadb",
  supabase: "supabase",
  firebase: "firebase",
  "firebase firestore": "firestore",
  "firebase realtime database": "realtimedb",
  mongodb: "mongodb",
  "gemini ai": "gemini",
  "google gemini ai": "gemini",
  paddleocr: "paddleocr",
  unity: "unity",
  "unity hub": "unity",
  git: "git",
  github: "github",
  "vs code": "vscode",
  "visual studio code": "vscode",
  "android studio": "androidstudio",
  "eclipse ide": "eclipse",
  figma: "figma",
  vercel: "vercel",
  canva: "canva",
  "google drive": "googledrive",
  "google docs": "googledocs",
  gmail: "gmail",
  xampp: "xampp",
  weka: "weka",
  rapidminer: "rapidminer",
  "oracle vm virtualbox": "virtualbox",
  "kali linux": "kalilinux",
  "oracle live sql": "oracle",
  anaconda: "anaconda",
  "machine learning": "ml",
  "iot sensors": "iotsensors",
  "google oauth": "googleoauth",
  paypal: "paypal",
};

export function getTechIconKey(techName: string): TechIconKey | null {
  return TECH_NAME_TO_ICON_KEY[techName.trim().toLowerCase()] ?? null;
}
