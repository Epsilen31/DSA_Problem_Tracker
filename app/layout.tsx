import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DSA Problem Tracker",
  description: "Track your DSA problem-solving progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var n=t||d;document.documentElement.dataset.theme=n;}catch(e){}})();",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
