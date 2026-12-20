export function BrazilFlag({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <clipPath id="br-circle">
        <circle cx="12" cy="12" r="11" />
      </clipPath>
      <g clipPath="url(#br-circle)">
        <rect width="24" height="24" fill="#009B3A" />
        <polygon points="12,3.5 21.5,12 12,20.5 2.5,12" fill="#FEDF00" />
        <circle cx="12" cy="12" r="4.3" fill="#002776" />
        <path
          d="M8.1 11.4c2.4-.7 5.3-.3 7.7 1.1"
          stroke="#FFFFFF"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </g>
      <circle
        cx="12"
        cy="12"
        r="10.75"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="0.6"
      />
    </svg>
  );
}

export function UsaFlag({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <clipPath id="us-circle">
        <circle cx="12" cy="12" r="11" />
      </clipPath>
      <g clipPath="url(#us-circle)">
        <rect width="24" height="24" fill="#FFFFFF" />
        <rect y="0" width="24" height="2" fill="#B22234" />
        <rect y="3.8" width="24" height="2" fill="#B22234" />
        <rect y="7.6" width="24" height="2" fill="#B22234" />
        <rect y="11.4" width="24" height="2" fill="#B22234" />
        <rect y="15.2" width="24" height="2" fill="#B22234" />
        <rect y="19" width="24" height="2" fill="#B22234" />
        <rect y="22.4" width="24" height="2" fill="#B22234" />
        <rect width="12.5" height="13.4" fill="#3C3B6E" />
        <circle cx="3.3" cy="3.3" r="0.7" fill="#FFFFFF" />
        <circle cx="6.4" cy="3.3" r="0.7" fill="#FFFFFF" />
        <circle cx="9.5" cy="3.3" r="0.7" fill="#FFFFFF" />
        <circle cx="4.85" cy="5.6" r="0.7" fill="#FFFFFF" />
        <circle cx="7.95" cy="5.6" r="0.7" fill="#FFFFFF" />
        <circle cx="3.3" cy="7.9" r="0.7" fill="#FFFFFF" />
        <circle cx="6.4" cy="7.9" r="0.7" fill="#FFFFFF" />
        <circle cx="9.5" cy="7.9" r="0.7" fill="#FFFFFF" />
        <circle cx="4.85" cy="10.2" r="0.7" fill="#FFFFFF" />
        <circle cx="7.95" cy="10.2" r="0.7" fill="#FFFFFF" />
      </g>
      <circle
        cx="12"
        cy="12"
        r="10.75"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="0.6"
      />
    </svg>
  );
}
