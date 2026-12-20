import { brand } from "./brand";

export function Brand() {
  return <span className="wordmark" role="img" aria-label={brand.name}>
    <img src={brand.icon} width="52" height="52" alt="" />
    <span>techno<br/>bulak</span>
  </span>;
}

export function WhatsAppIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.55 16.46L1 23l5.66-1.46A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.6 16.74l-.36-.21-3.27.84.86-3.2-.24-.39A9 9 0 0 1 12 3Z"/>
    <path d="M8.6 6.65c-.47 0-.8.17-1.12.51-.49.53-1.06 1.24-1.06 2.53 0 1.59 1.2 3.43 2.99 5.12 1.64 1.55 3.73 2.58 5.44 2.58 1.3 0 2.68-.87 2.94-1.99.1-.48.06-.96-.31-1.16l-2.48-1.2c-.4-.18-.63-.12-.85.16l-.99 1.2c-.17.2-.36.22-.62.1a8.79 8.79 0 0 1-3.36-3.1c-.16-.25-.16-.42.04-.66l.88-1.08c.16-.23.12-.44.02-.7L9.16 6.97c-.11-.25-.27-.32-.56-.32Z"/>
  </svg>;
}

export function InstagramIcon() {
  return <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.45"/>
    <circle cx="17.75" cy="6.25" r="1.2" fill="currentColor" stroke="none"/>
  </svg>;
}
