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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#111827" />
          <path
            d="M16 8.5C15.1 8.5 14.3 9.2 13.4 10.7L7.5 21.8C7.1 22.6 7.7 23.5 8.6 23.5C9.4 23.5 10.1 22.9 10.7 21.8L16 12.6L21.3 21.8C21.9 22.9 22.6 23.5 23.4 23.5C24.3 23.5 24.9 22.6 24.5 21.8L18.6 10.7C17.7 9.2 16.9 8.5 16 8.5Z"
            fill="#FFFFFF"
          />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1F1918" />
          <path d="M13 7.5C14.5 9.2 12 11 13.8 12.8M17.2 6.5C18.8 8.5 16 10.5 17.8 12.8" stroke="#EA2D2E" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9.5 15.5H20.5V19.5C20.5 22 18 24 15 24C12 24 9.5 22 9.5 19.5V15.5Z" fill="#5382A1" />
          <path d="M20.5 16.5H22.2C23.3 16.5 24 17.3 24 18.4C24 19.5 23.3 20.3 22.2 20.3H20.5" stroke="#5382A1" strokeWidth="1.8" />
          <path d="M8.5 26H22" stroke="#EA2D2E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "csharp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path d="M16 4L26.4 10V22L16 28L5.6 22V10L16 4Z" fill="#68217A" />
          <path
            d="M15.8 12.5C13.3 11.4 10.5 13 10.5 16C10.5 19 13.3 20.6 15.8 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M19 13.5V18.5M22 13.5V18.5M17.8 15H23.2M17.8 17H23.2"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0B2D39" />
          <path
            d="M8.5 22C10.5 14.5 15 10 21.5 9.5C22.8 9.4 24 10.2 24.5 11.2C22.4 11.2 21.2 12.4 21 14.2C20.8 16.4 22.5 18.5 24 19.8C20.8 19.8 18.5 18 17.5 15.8C15.5 16.2 13 18.6 11.5 22H8.5Z"
            fill="#00758F"
            stroke="#F29111"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1F2937" />
          <path d="M10 22L12.5 8L17.2 16.5L10 22Z" fill="#FFA000" />
          <path d="M10 22L19.5 10.5L22 22L16 25.5L10 22Z" fill="#FFCA28" />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path
            d="M16 6.5L23.5 10.8V19.4L16 23.7L8.5 19.4V10.8L16 6.5ZM16 6.5V15.1M23.5 10.8L16 15.1M8.5 10.8L16 15.1M16 23.7V15.1"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path d="M21.5 6.5L25 8.2V23.8L21.5 25.5L12.5 17L8.5 20L7 18.5L10.5 16L7 13.5L8.5 12L12.5 15L21.5 6.5Z" fill="#007ACC" />
          <path d="M21.5 10.5L14.8 16L21.5 21.5V10.5Z" fill="#0F172A" />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F2942" />
          <ellipse cx="16" cy="10" rx="8" ry="3" fill="#38BDF8" />
          <path d="M8 10V16C8 17.7 11.6 19 16 19C20.4 19 24 17.7 24 16V10" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M8 16V22C8 23.7 11.6 25 16 25C20.4 25 24 23.7 24 22V16" stroke="#7DD3FC" strokeWidth="1.8" />
        </svg>
      );

    case "r":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#172554" />
          <ellipse cx="14.5" cy="15.5" rx="9" ry="6.5" stroke="#94A3B8" strokeWidth="2.2" />
          <path d="M14 23.5V12.5H18.8C20.7 12.5 21.8 13.5 21.8 15.1C21.8 16.6 20.8 17.6 19.1 17.8L22.2 23.5M14 17.8H18.6" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "cpp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path d="M16 4L26.4 10V22L16 28L5.6 22V10L16 4Z" fill="#00599C" />
          <path d="M15.8 12.3C13.1 11.1 10.2 12.8 10.2 16C10.2 19.2 13.1 20.9 15.8 19.7" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19 14.3V17.7M17.3 16H20.7M23 14.3V17.7M21.3 16H24.7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "mariadb":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#002B49" />
          <path d="M7.5 21.5C9.5 14 14 9.5 19.5 9.5C21.8 9.5 23.5 10.8 24.5 12.5C22.4 12.5 20.8 13.5 20.5 15.5C20.2 17.6 22 19.8 23.8 21.2C20.5 21.2 18.2 19.4 17 17C14.8 17.4 12 19.4 10.5 21.5H7.5Z" fill="#C0765A" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1F2937" />
          <path d="M10 21.5L12.5 8.5L17 16.5L10 21.5Z" fill="#FFA000" />
          <path d="M10 21.5L19 11L21.5 21.5L15.8 24.8L10 21.5Z" fill="#FFCA28" />
          <circle cx="22.5" cy="9.5" r="2.2" fill="#4ADE80" />
        </svg>
      );

    case "androidstudio":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F291E" />
          <circle cx="16" cy="14" r="6.5" stroke="#3DDC84" strokeWidth="2" />
          <path d="M16 7V10M11.5 24.5L16 14L20.5 24.5M12.2 20H19.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "eclipse":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1E1B4B" />
          <circle cx="17" cy="16" r="8.5" fill="#4F46E5" />
          <path d="M9.5 16C9.5 11.3 13.3 7.5 18 7.5C12.5 7.5 8 11.3 8 16C8 20.7 12.5 24.5 18 24.5C13.3 24.5 9.5 20.7 9.5 16Z" fill="#F59E0B" />
          <path d="M9 13.5H25M8.5 16H25.5M9 18.5H25" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#09090B" />
          <path d="M16 8L24.5 22.8H7.5L16 8Z" fill="#FFFFFF" />
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <circle cx="16" cy="16" r="14.5" fill="url(#canva-grad)" />
          <path d="M20.2 12.2C18.8 10.7 16.5 10.5 14.7 11.6C12.3 13.1 11.4 16.7 12.8 19.2C14.1 21.5 17.2 22.1 19.5 20.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <defs>
            <linearGradient id="canva-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#FB7A24" />
          <path d="M9.5 9.5L22.5 22.5M22.5 9.5L9.5 22.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="#FB7A24" />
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
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#1D4ED8" />
          <path d="M7.5 16H11.5L14 10L17.5 22L20.5 14L22 16H24.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "kalilinux":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path d="M8 19C11 13.5 17 10.5 24 10.5C20.5 12.5 19.5 15 22 18C18.5 17.5 16 19 15 22.5C13 20.5 10.5 19.5 8 19Z" fill="#38BDF8" />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#2A0A0A" />
          <rect x="6.5" y="11" width="19" height="10" rx="5" stroke="#F80000" strokeWidth="2.8" />
        </svg>
      );

    case "anaconda":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect width="32" height="32" rx="8" fill="#052E16" />
          <circle cx="16" cy="16" r="8" stroke="#44A833" strokeWidth="3.2" strokeDasharray="36 8" />
          <circle cx="20.5" cy="9.5" r="2" fill="#86EFAC" />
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
