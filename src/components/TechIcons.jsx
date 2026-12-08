export function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  switch (iconKey) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 7.5H16L15.6 11H8.4L8.8 15L12 16L15.2 15L15.4 13"
            stroke="#FF5C35"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 7.5H16L12 11H15.5L15 15.2L12 16.2L9 15.2L8.8 13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10.5 11V15.5C10.5 16.5 9.8 17 8.8 17C8.1 17 7.6 16.7 7.3 16.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16.5 11.7C16.1 11.2 15.4 11 14.7 11C13.7 11 13.1 11.5 13.1 12.2C13.1 13 13.8 13.3 14.9 13.7C16 14.1 16.7 14.5 16.7 15.5C16.7 16.4 15.9 17 14.7 17C13.7 17 13 16.6 12.6 16"
            stroke="#FF5C35"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9.5 16V8H13C14.2 8 15 8.7 15 9.8C15 10.7 14.4 11.4 13.5 11.6C14.6 11.8 15.3 12.6 15.3 13.7C15.3 15 14.3 16 12.9 16H9.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9.5 11.8H13" stroke="#FF5C35" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#FF5C35" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M6.8 14V10H8.4C9.2 10 9.6 10.4 9.6 11.1C9.6 11.8 9.2 12.2 8.4 12.2H6.8M11.6 9.5V14M11.6 11.4H13.4C14 11.4 14.3 11.8 14.3 12.4V14M16.2 14V10H17.7C18.4 10 18.8 10.4 18.8 11.1C18.8 11.8 18.4 12.2 17.7 12.2H16.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.5L14.5 14.5V9.2"
            stroke="#FF5C35"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12"
            stroke="#FF5C35"
            strokeWidth="1.5"
          />
        </svg>
      )
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.2 3.2L5.4 13.4C4.9 14.1 5.4 15 6.2 15H11.6L10.8 20.8L18.6 10.6C19.1 9.9 18.6 9 17.8 9H12.4L13.2 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.4 9H17.8L10.8 20.8" stroke="#FF5C35" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8L21.2 12L12 21.2L2.8 12L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="8.5" r="1.5" fill="#FF5C35" />
          <circle cx="12" cy="15.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="15.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 10V14M13 9.5L14.5 11" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C7 3 3 7 3 12C3 16 5.6 19.4 9.2 20.6C9.6 20.7 9.8 20.4 9.8 20.1V18.3C7.3 18.8 6.8 17.2 6.8 17.2C6.4 16.2 5.8 15.9 5.8 15.9C5 15.3 5.9 15.3 5.9 15.3C6.8 15.4 7.3 16.3 7.3 16.3C8.1 17.7 9.4 17.3 9.9 17.1C10 16.5 10.2 16.1 10.5 15.9C8.5 15.7 6.4 14.9 6.4 11.4C6.4 10.4 6.8 9.6 7.4 9C7.3 8.7 7 7.8 7.5 6.6C7.5 6.6 8.3 6.3 9.9 7.5C10.6 7.3 11.3 7.2 12 7.2C12.7 7.2 13.4 7.3 14.1 7.5C15.7 6.3 16.5 6.6 16.5 6.6C17 7.8 16.7 8.7 16.6 9C17.2 9.6 17.6 10.4 17.6 11.4C17.6 14.9 15.5 15.7 13.5 15.9C13.8 16.2 14.2 16.8 14.2 17.7V20.1C14.2 20.4 14.4 20.7 14.8 20.6C18.4 19.4 21 16 21 12C21 7 17 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.5 3.5L20 5.2V18.8L16.5 20.5L7.5 12L4.2 14.8L3 13.6L6 12L3 10.4L4.2 9.2L7.5 12L16.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16.5 3.5V20.5" stroke="#FF5C35" strokeWidth="1.5" />
        </svg>
      )
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 3.5H12V9H9C7.5 9 6.2 7.8 6.2 6.25C6.2 4.7 7.5 3.5 9 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 3.5H15C16.5 3.5 17.8 4.7 17.8 6.25C17.8 7.8 16.5 9 15 9H12V3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M9 9H12V14.5H9C7.5 14.5 6.2 13.3 6.2 11.75C6.2 10.2 7.5 9 9 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="14.9" cy="11.75" r="2.75" stroke="#FF5C35" strokeWidth="1.5" />
          <path
            d="M9 14.5H12V17.75C12 19.3 10.7 20.5 9.1 20.5C7.5 20.5 6.2 19.3 6.2 17.75C6.2 16.2 7.5 14.5 9 14.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5C9.3 6.5 7.7 7.8 7 10.5C8 9.2 9.2 8.7 10.5 9C11.3 9.2 11.8 9.8 12.4 10.4C13.4 11.4 14.5 12.5 17 12.5C19.7 12.5 21.3 11.2 22 8.5C21 9.8 19.8 10.3 18.5 10C17.7 9.8 17.2 9.2 16.6 8.6C15.6 7.6 14.5 6.5 12 6.5Z"
            stroke="#FF5C35"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 12.5C4.3 12.5 2.7 13.8 2 16.5C3 15.2 4.2 14.7 5.5 15C6.3 15.2 6.8 15.8 7.4 16.4C8.4 17.4 9.5 18.5 12 18.5C14.7 18.5 16.3 17.2 17 14.5C16 15.8 14.8 16.3 13.5 16C12.7 15.8 12.2 15.2 11.6 14.6C10.6 13.6 9.5 12.5 7 12.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 10.5H12.5M10 10.5V16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M17.2 11.4C16.8 10.9 16.1 10.6 15.4 10.6C14.4 10.6 13.8 11.1 13.8 11.9C13.8 12.7 14.5 13 15.6 13.4C16.7 13.8 17.4 14.2 17.4 15.2C17.4 16.1 16.6 16.7 15.4 16.7C14.4 16.7 13.7 16.3 13.3 15.7"
            stroke="#FF5C35"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4C8.2 4 5.5 6.4 5.5 9.8C5.5 12.5 7 14.8 9 15.8V19.2C9 20 9.6 20.5 10.4 20.5C11.2 20.5 11.8 19.9 11.8 19.1V16.5C12 16.5 12.3 16.5 12.5 16.5C16.2 16.3 18.5 13.6 18.5 9.8C18.5 6.4 15.8 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="9.5" r="1" fill="#FF5C35" />
          <circle cx="14" cy="9.5" r="1" fill="#FF5C35" />
        </svg>
      )
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 10L10 12L7.5 14M12 14H16.5" stroke="#FF5C35" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.5 5.2L12.4 20.2C12.2 20.5 11.8 20.5 11.6 20.2L3.5 5.2C3.3 4.8 3.6 4.4 4.1 4.5L12 6.4L19.9 4.5C20.4 4.4 20.7 4.8 20.5 5.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12.8 4.2L9.8 11.2L12.4 10.6L11.4 15.8" stroke="#FF5C35" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    default:
      return null
  }
}
