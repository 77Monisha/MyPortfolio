import { ThemeProvider } from "@/components/theme-provider";
// Self-hosted (see lib/portfolio-fonts.js for why not next/font/google);
// `.site-fonts` in globals.css sets --font-serif / --font-sans.
import "@fontsource-variable/lora/wght.css";
import "@fontsource-variable/lora/wght-italic.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./globals.css";
import { SITE_URL, pageMetadata } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Monisha Chaurasia | Software Engineer Portfolio",
    description:
      "Software Engineer building scalable, accessible, production-ready web applications with React and Next.js.",
    path: "/",
  }),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="site-fonts font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
