// A download arrow into a tray, drawn as a vector so it scales and colors with the text.
export function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12m-5-5 5 5 5-5" />
      <path d="M4 15v4h16v-4" />
    </svg>
  );
}
