export default function SocialIcon({ name, className = 'size-5' }) {
  const props = {
    viewBox: '0 0 24 24',
    className,
    fill: 'currentColor',
    'aria-hidden': true,
    focusable: 'false',
  };

  if (name === 'Instagram') {
    return (
      <svg {...props}>
        <path d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm0 2A3.2 3.2 0 0 0 4 7.2v9.6A3.2 3.2 0 0 0 7.2 20h9.6a3.2 3.2 0 0 0 3.2-3.2V7.2A3.2 3.2 0 0 0 16.8 4H7.2Zm4.8 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
      </svg>
    );
  }

  if (name === 'TikTok') {
    return (
      <svg {...props}>
        <path d="M19.6 8.2a7.1 7.1 0 0 1-4.4-1.5v7.1a6.1 6.1 0 1 1-5.3-6V11a2.8 2.8 0 1 0 2.1 2.7V2.5h3.2c.3 2.1 1.9 3.8 4.4 4.1v1.6Z" />
      </svg>
    );
  }

  if (name === 'Facebook') {
    return (
      <svg {...props}>
        <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.4Z" />
      </svg>
    );
  }

  if (name === 'LinkedIn') {
    return (
      <svg {...props}>
        <path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 9h3.2v11H3.6V9Zm5.2 0h3v1.5h.1A3.3 3.3 0 0 1 15 8.8c3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H8.8V9Z" />
      </svg>
    );
  }

  return null;
}
