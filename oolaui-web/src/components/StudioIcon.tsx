type StudioIconName = "check" | "monitor" | "moon" | "palette" | "sun" | "bell" | "help" | "user" | "key" | "camera" | "chevron-down" | "logout";

const PATHS: Record<StudioIconName, string[]> = {
  check: ["m5 12 4 4L19 6"],
  monitor: ["M3 4h18v13H3z", "M8 21h8", "M12 17v4"],
  moon: ["M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"],
  palette: ["M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3h1.4A4.5 4.5 0 0 0 22 10.2C22 6.2 17.5 3 12 3Z", "M7.5 10h.01", "M10 7h.01", "M15 7.5h.01", "M17 11h.01"],
  sun: ["M12 3v2", "M12 19v2", "m4.9 4.9 1.4 1.4", "m17.7 17.7 1.4 1.4", "M3 12h2", "M19 12h2", "m4.9 19.1 1.4-1.4", "m17.7 6.3 1.4-1.4", "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9", "M10 21h4"],
  help: ["M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3", "M12 17h.01", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"],
  user: ["M20 21a8 8 0 0 0-16 0", "M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"],
  key: ["M21 2l-2 2", "M7.5 15.5a5 5 0 1 1 3.5-8.5L22 18l-4 4-3-3-2 2-3-3 2-2-2-2Z"],
  camera: ["M14 4h-4L8 7H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-3Z", "M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"],
  "chevron-down": ["m6 9 6 6 6-6"],
  logout: ["M10 17l5-5-5-5", "M15 12H3", "M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"],
};

export function StudioIcon({ name, size = 18 }: { name: StudioIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[name].map((d, index) => <path key={index} d={d} />)}
    </svg>
  );
}
