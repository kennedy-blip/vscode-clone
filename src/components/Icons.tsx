import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const FolderIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
    <path d="M1 3.5A1.5 1.5 0 0 1 2.5 2h3.879a1.5 1.5 0 0 1 1.06.44l1.122 1.12A1.5 1.5 0 0 0 9.62 4H13.5A1.5 1.5 0 0 1 15 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 12.5v-9z" />
  </svg>
);

export const FolderOpenIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
    <path d="M1.5 3.5A1.5 1.5 0 0 1 3 2h3.879a1.5 1.5 0 0 1 1.06.44l.94.94H13a2 2 0 0 1 2 2v.5a.5.5 0 0 1-.5.5H.5a.5.5 0 0 1-.5-.5v-1zm0 4A1.5 1.5 0 0 0 0 9v3.5A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5H1.5z" />
  </svg>
);

export const FileIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
    <path d="M4 1.5A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V6.207a.5.5 0 0 0-.146-.353L9.146 1.646A.5.5 0 0 0 8.793 1.5H4z" />
  </svg>
);

// TypeScript icon (blue)
export const TypeScriptIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#3178c6">
    <path d="M1 1h14v14H1V1zm7.5 8.1v1.9h2.3c.3 0 .6-.1.9-.2.4-.2.6-.5.6-1 0-.6-.4-.9-.8-1-.1 0-.3-.1-.5-.1H9.5v-.6c0-.3.1-.5.4-.6.2-.1.4-.1.7-.1h1.4V5.7h-1.9c-.8 0-1.4.3-1.8.7-.3.3-.5.8-.5 1.4v.4h-.9v1.5h.9v4h1.7v-4h1z" />
  </svg>
);

// JavaScript icon (yellow)
export const JavaScriptIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#f7df1e">
    <path d="M1 1h14v14H1V1zm4.5 11.2c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.2.9-2 2.3-2 1 0 1.7.4 2.2 1.3l-1.2.8c-.3-.5-.5-.7-.9-.7-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.1c1.3.5 2 1.1 2 2.4 0 1.4-1.1 2.1-2.5 2.1-1.4 0-2.3-.7-2.8-1.6l1.2-.7zm5.9.2c.2.4.5.7 1 .7.4 0 .7-.2.7-.9V7.7h1.5v4.5c0 1.5-.9 2.2-2.2 2.2-1.2 0-1.9-.6-2.2-1.4l1.2-.6z" />
  </svg>
);

// React icon (cyan)
export const ReactIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#61dafb">
    <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
    <path d="M8 11.5c3.5 0 6.5-1.5 6.5-3.5S11.5 4.5 8 4.5 1.5 6 1.5 8s3 3.5 6.5 3.5zm0-1c2.8 0 5.5-1.1 5.5-2.5S10.8 5.5 8 5.5 2.5 6.6 2.5 8s2.7 2.5 5.5 2.5z" />
    <path d="M5.2 12.7c1.8 1 4.5-.5 6.1-3.2s1.4-5.7-.4-6.7-4.5.5-6.1 3.2-1.4 5.7.4 6.7zm-.5-.9c-1.3-.7-1.2-3 .3-5.2s3.7-3.4 5-2.7 1.2 3-.3 5.2-3.7 3.4-5 2.7z" />
    <path d="M10.8 12.7c1.8-1 1.9-4 .4-6.7S6.5 1.5 4.7 2.5s-1.9 4-.4 6.7 3.8 3.7 6.5 3.5zm.5-.9c-1.3.7-3.5-.5-5-2.7s-1.6-4.5-.3-5.2 3.5.5 5 2.7 1.6 4.5.3 5.2z" />
  </svg>
);

// HTML icon (orange)
export const HtmlIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#e44d26">
    <path d="M2 1l1.2 13.5L8 16l4.8-1.5L14 1H2zm9.3 4H5.5l.2 1.7h5.4l-.5 5.5-2.6.7-2.6-.7-.2-2.4h1.8l.1 1.2.9.2.9-.2.1-1.9H4.8l-.4-5h6.9v.7z" />
  </svg>
);

// CSS icon (blue)
export const CssIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#264de4">
    <path d="M2 1l1.2 13.5L8 16l4.8-1.5L14 1H2zm9.1 4l-.1 1.2-3.9 1.7h3.7l-.4 4.8-2.4.6-2.4-.6-.1-2.4h1.5l.1 1.2.9.2.9-.2.1-1.9H4.8l-.3-4h6.6z" />
  </svg>
);

// JSON icon (yellow)
export const JsonIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#cbcb41">
    <path d="M2 2v12h12V2H2zm3.5 9.5c-.8 0-1.5-.3-2-.8l.7-.7c.3.3.8.5 1.3.5.6 0 .9-.2.9-.6 0-.3-.2-.5-.7-.6l-.5-.1c-.9-.2-1.4-.6-1.4-1.4 0-.9.7-1.5 1.7-1.5.7 0 1.3.3 1.7.7l-.6.7c-.3-.3-.7-.4-1.1-.4-.5 0-.7.2-.7.5 0 .3.2.5.7.6l.5.1c.9.2 1.4.6 1.4 1.4 0 1-.8 1.6-1.9 1.6zm5.5-.5c0 .8-.5 1.3-1.4 1.3-.6 0-1.1-.2-1.5-.6l.6-.7c.2.2.5.4.9.4.4 0 .6-.2.6-.5V7.5h1.3V11zm1.5-4H8.5V5.5h3.5V6h-2v1h1.5v.5H10v1h2V7z" />
  </svg>
);

// Markdown icon (white/grey)
export const MarkdownIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#519aba">
    <path d="M14 3H2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM3.5 11V6.5L5.5 9l2-2.5V11H9V5H7L5.5 7 4 5H2v6h1.5zm10 0l-2.5-3H12V5h-1v3H9l2.5 3h2z" />
  </svg>
);

// Image icon
export const ImageIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#8bc34a">
    <path d="M2 2v12h12V2H2zm1 1h10v8l-2-2-2 2-3-3-3 3V3z" />
    <circle cx="6" cy="6" r="1.5" />
  </svg>
);

// Git icon
export const GitIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#f05032">
    <path d="M8 1a7 7 0 0 0-2.5 13.5v-2c-1.3-.4-2-1.4-2-2.5 0-.8.3-1.5.9-2 .3-.2.4-.5.4-.8 0-.4-.3-.8-.7-.8-.1 0-.3 0-.4.1C2.8 7.5 2 8.9 2 10.5c0 1.9 1.1 3.5 3 4.2V15h2v-1c.3 0 .7 0 1 0V15h2v-.8c1.9-.7 3-2.3 3-4.2 0-1.6-.8-3-2.2-4-.1-.1-.3-.1-.4-.1-.4 0-.7.4-.7.8 0 .3.1.6.4.8.6.5.9 1.2.9 2 0 1.1-.7 2.1-2 2.5v-2.5l1.5-1.5-1.5-1.5V5.5c.6-.2 1-.8 1-1.5 0-.8-.7-1.5-1.5-1.5S7 3.2 7 4c0 .7.4 1.3 1 1.5V6L6.5 7.5 8 9v4c-.3 0-.7 0-1 0V9L5.5 7.5 7 6V5.5c-.6-.2-1-.8-1-1.5 0-.8.7-1.5 1.5-1.5S9 3.2 9 4c0 .7-.4 1.3-1 1.5v1l1.5 1.5L8 9.5v2c1 0 1.8-.4 2.4-1 .5-.5.8-1.2.8-2 0-.6-.2-1.2-.6-1.7-.1-.1-.1-.3-.1-.4 0-.3.2-.5.5-.5.1 0 .2 0 .3.1C12.1 7.2 13 8.7 13 10.5c0 2-1.2 3.8-3.5 4.4V15h-1v-1c-.3 0-.7 0-1 0v1H6v-.4C3.7 13.8 2.5 12 2.5 10c0-1.8.9-3.4 2.7-4.3.1 0 .2-.1.3-.1.3 0 .5.2.5.5 0 .2-.1.3-.2.4-.4.5-.6 1.1-.6 1.8 0 .8.3 1.5.8 2 .6.6 1.4 1 2.4 1V8.5L6.5 7 8 5.5V5c-.6-.2-1-.8-1-1.5C7 2.7 7.7 2 8.5 2S10 2.7 10 3.5c0 .7-.4 1.3-1 1.5v.5L10.5 7 9 8.5v2c1 0 1.8-.4 2.4-1 .5-.5.8-1.2.8-2 0-.6-.2-1.2-.6-1.7-.1-.1-.1-.3-.1-.4 0-.3.2-.5.5-.5.1 0 .2 0 .3.1C14.1 6.2 15 7.7 15 9.5c0 2.3-1.5 4.2-4 4.9V15H9v-.5c-.3 0-.7 0-1 0v.5H6v-.4c-2.3-.6-4-2.5-4-4.6 0-2 1.2-3.8 3.5-4.4V4.5c0-.3.2-.5.5-.5s.5.2.5.5V5c.6.2 1 .8 1 1.5 0 .8-.7 1.5-1.5 1.5S5 7.3 5 6.5c0-.7.4-1.3 1-1.5v-.4c-2.1.6-3.5 2.3-3.5 4.4 0 2 1.4 3.7 3.5 4.3V14h2v-1l1-.5v1.5l1 .5V14h2v-.8c1.9-.5 3-2 3-3.7 0-1.5-.7-2.8-2-3.6-.1 0-.1-.1-.2-.1-.2 0-.3.1-.3.3 0 .1 0 .2.1.2.5.6.7 1.3.7 2 0 1-.4 1.9-1.1 2.6-.8.7-1.9 1.1-3.1 1.1V8l2-2-2-2V3.5c0-.3-.2-.5-.5-.5s-.5.2-.5.5V4L5.5 6l2 2v3.5c-1.2-.1-2.2-.5-2.9-1.2-.6-.6-.9-1.3-.9-2.1 0-.6.2-1.1.5-1.6.1-.1.1-.2.1-.3 0-.2-.2-.4-.4-.4-.1 0-.2 0-.3.1C2.6 7.1 2 8.4 2 9.5c0 2.1 1.4 3.9 4 4.5v1h1v-1.5l1 .5v1l1-.5v-1l1 .5V15h1v-.5c2.2-.5 4-2.1 4-4.5 0-2-1.1-3.5-3-4.3v-.4c0-.3-.2-.5-.5-.5z" />
  </svg>
);

// Config/Settings icon
export const ConfigIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#859900">
    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3.5 8a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0z" />
    <path d="M8 0v3M8 13v3M0 8h3M13 8h3M2.1 2.1l2.1 2.1M11.8 11.8l2.1 2.1M2.1 13.9l2.1-2.1M11.8 4.2l2.1-2.1" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

// Lock icon
export const LockIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="#6d8a88">
    <path d="M4 6V4a4 4 0 1 1 8 0v2h1a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h1zm2 0h4V4a2 2 0 1 0-4 0v2z" />
  </svg>
);

// Get file icon based on extension
export const getFileIcon = (filename: string): React.FC<IconProps> => {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  
  const iconMap: Record<string, React.FC<IconProps>> = {
    'ts': TypeScriptIcon,
    'tsx': TypeScriptIcon,
    'js': JavaScriptIcon,
    'jsx': JavaScriptIcon,
    'html': HtmlIcon,
    'htm': HtmlIcon,
    'css': CssIcon,
    'scss': CssIcon,
    'sass': CssIcon,
    'less': CssIcon,
    'json': JsonIcon,
    'md': MarkdownIcon,
    'mdx': MarkdownIcon,
    'png': ImageIcon,
    'jpg': ImageIcon,
    'jpeg': ImageIcon,
    'gif': ImageIcon,
    'svg': ImageIcon,
    'webp': ImageIcon,
    'gitignore': GitIcon,
    'gitattributes': GitIcon,
    'env': LockIcon,
    'lock': LockIcon,
    'yaml': ConfigIcon,
    'yml': ConfigIcon,
    'toml': ConfigIcon,
    'ini': ConfigIcon,
    'config': ConfigIcon,
  };
  
  return iconMap[ext] || FileIcon;
};
