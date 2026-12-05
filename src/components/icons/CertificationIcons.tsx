import type { CertificationIssuerKey } from "@/types/portfolio";

interface CertificationIssuerLogoProps {
  issuerKey: CertificationIssuerKey;
  className?: string;
}

/**
 * Vector emblem seals for each credential issuer (SAP, Google Gemini, Oracle, ADBI, Cisco, IBM).
 * Pure geometric paths so icons stay crisp at any DPI and without webfont dependencies.
 */
export function CertificationIssuerLogo({
  issuerKey,
  className = "h-6 w-6",
}: CertificationIssuerLogoProps) {
  switch (issuerKey) {
    case "sap":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="sap-badge-grad" x1="2" y1="10" x2="34" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0070F2" />
              <stop offset="1" stopColor="#00A3FF" />
            </linearGradient>
          </defs>
          <path d="M2 10H34L25.5 26H2V10Z" fill="url(#sap-badge-grad)" />
          <path
            d="M9.6 15.1C9.2 14.5 8.4 14.2 7.5 14.2C6.3 14.2 5.4 14.9 5.4 15.9C5.4 17.7 9.7 17.2 9.7 19.4C9.7 20.6 8.7 21.4 7.3 21.4C6.2 21.4 5.4 20.9 5 20.1"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M11.6 21.4L14.1 14.2L16.6 21.4M12.4 19.2H15.8"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6 21.4V14.2H21C22.2 14.2 22.9 15 22.9 16.1C22.9 17.2 22.2 18 21 18H18.6"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "google":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <rect
            x="4"
            y="10"
            width="24"
            height="12"
            rx="6"
            stroke="#C74634"
            strokeWidth="3.3"
          />
        </svg>
      );

    case "adbi":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path
            d="M16 3.5L26 7.8V15.4C26 21.4 21.7 26.2 16 28.5C10.3 26.2 6 21.4 6 15.4V7.8L16 3.5Z"
            fill="#00509d"
          />
          <path
            d="M16 6.8L22.8 9.7V15.2C22.8 19.4 19.9 22.9 16 24.8C12.1 22.9 9.2 19.4 9.2 15.2V9.7L16 6.8Z"
            fill="#4A90E2"
            fillOpacity="0.32"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M11.6 19.5L16 10.6L20.4 19.5M13.2 16.8H18.8"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "cisco":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path
            d="M4 14.5V18.5M7 11.5V20.5M10 7.5V22.5M13 11.5V20.5M16 14.5V18.5M19 11.5V20.5M22 7.5V22.5M25 11.5V20.5M28 14.5V18.5"
            stroke="#049FD9"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ibm":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true" fill="none">
          <g fill="#0F62FE">
            {/* Bar 1 */}
            <rect x="2.5" y="11" width="6" height="1.15" />
            <rect x="10.5" y="11" width="7.8" height="1.15" />
            <rect x="21.5" y="11" width="3.5" height="1.15" />
            <rect x="30" y="11" width="3.5" height="1.15" />
            {/* Bar 2 */}
            <rect x="2.5" y="12.8" width="6" height="1.15" />
            <rect x="10.5" y="12.8" width="8.6" height="1.15" />
            <rect x="21.5" y="12.8" width="4.2" height="1.15" />
            <rect x="29.3" y="12.8" width="4.2" height="1.15" />
            {/* Bar 3 */}
            <rect x="4.3" y="14.6" width="2.4" height="1.15" />
            <rect x="12" y="14.6" width="2.2" height="1.15" />
            <rect x="17" y="14.6" width="2.2" height="1.15" />
            <rect x="22.8" y="14.6" width="2.1" height="1.15" />
            <rect x="25.3" y="14.6" width="1.6" height="1.15" />
            <rect x="28.1" y="14.6" width="1.6" height="1.15" />
            <rect x="30.1" y="14.6" width="2.1" height="1.15" />
            {/* Bar 4 */}
            <rect x="4.3" y="16.4" width="2.4" height="1.15" />
            <rect x="12" y="16.4" width="6.2" height="1.15" />
            <rect x="22.8" y="16.4" width="2.1" height="1.15" />
            <rect x="25.9" y="16.4" width="3.2" height="1.15" />
            <rect x="30.1" y="16.4" width="2.1" height="1.15" />
            {/* Bar 5 */}
            <rect x="4.3" y="18.2" width="2.4" height="1.15" />
            <rect x="12" y="18.2" width="6.2" height="1.15" />
            <rect x="22.8" y="18.2" width="2.1" height="1.15" />
            <rect x="26.5" y="18.2" width="2" height="1.15" />
            <rect x="30.1" y="18.2" width="2.1" height="1.15" />
            {/* Bar 6 */}
            <rect x="4.3" y="20" width="2.4" height="1.15" />
            <rect x="12" y="20" width="2.2" height="1.15" />
            <rect x="17" y="20" width="2.2" height="1.15" />
            <rect x="22.8" y="20" width="2.1" height="1.15" />
            <rect x="26.8" y="20" width="1.4" height="1.15" />
            <rect x="30.1" y="20" width="2.1" height="1.15" />
            {/* Bar 7 */}
            <rect x="2.5" y="21.8" width="6" height="1.15" />
            <rect x="10.5" y="21.8" width="8.6" height="1.15" />
            <rect x="21.5" y="21.8" width="3.5" height="1.15" />
            <rect x="27" y="21.8" width="1" height="1.15" />
            <rect x="30" y="21.8" width="3.5" height="1.15" />
            {/* Bar 8 */}
            <rect x="2.5" y="23.6" width="6" height="1.15" />
            <rect x="10.5" y="23.6" width="7.8" height="1.15" />
            <rect x="21.5" y="23.6" width="3.5" height="1.15" />
            <rect x="30" y="23.6" width="3.5" height="1.15" />
          </g>
        </svg>
      );
  }
}

/**
 * 3-leaf laurel branch SVG flanking the VERIFY footer label.
 */
export function LaurelBranch({ className = "h-[14px] w-auto shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 13 22" className={className} aria-hidden="true" fill="none">
      <path
        d="M9.5 3.5C6.2 6.8 5.2 12 8.2 18.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M7.2 6.3C5 5.4 3.4 6.2 3.1 7.9C4.7 8.4 6.2 7.8 7.2 6.3Z"
        fill="currentColor"
      />
      <path
        d="M6.1 10.8C3.7 10.1 2.2 11.1 2.1 12.9C3.8 13.2 5.3 12.4 6.1 10.8Z"
        fill="currentColor"
      />
      <path
        d="M6.9 15.2C4.6 15.1 3.5 16.4 3.9 18.1C5.5 17.9 6.6 16.8 6.9 15.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
