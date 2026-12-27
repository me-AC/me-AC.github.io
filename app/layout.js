import "@fontsource/dejavu-sans/400.css";
import "@fontsource/dejavu-sans/700.css";
import "@fontsource/dejavu-mono/400.css";
import "./globals.css";
import { profile } from "./resume";

const title = `${profile.name} – ${profile.role}`;

export const metadata = {
  title,
  description: profile.summary,
  openGraph: { title, description: profile.summary, type: "profile" },
};

export const viewport = { colorScheme: "light dark" };

// Runs before first paint so a saved theme never flashes the wrong colours.
const applyTheme = `try{const t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
