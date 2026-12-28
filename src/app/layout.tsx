import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Syne,
} from "next/font/google";
import "./globals.css";
import { Provider } from "@/components/providers/Provider";
import { Header } from "@/components/ui/Header";

const SITE_URL = "https://www.mayankv.me";

const inter = Inter({
  variable: "--font-inter-next",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne-next",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-next",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-next",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Mayank Verma | Full Stack, Gen AI & DevOps Engineer",
  description:
    "Portfolio of Mayank Verma — Full Stack, Gen AI & DevOps Engineer (CS Undergrad @ IIIT Kottayam). Specialized in Next.js, FastAPI, Generative AI, RAG systems, Docker, Terraform, and cloud infrastructure.",
  keywords: [
    "Mayank Verma",
    "Full Stack Engineer",
    "Gen AI Engineer",
    "DevOps Engineer",
    "Generative AI",
    "RAG Systems",
    "Next.js",
    "FastAPI",
    "Docker",
    "Terraform",
    "IIIT Kottayam",
    "Competitive Programming",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Mayank Verma", url: "https://github.com/MayankV004" }],
  creator: "Mayank Verma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Mayank Verma | Full Stack, Gen AI & DevOps Engineer",
    description:
      "Portfolio of Mayank Verma — Full Stack, Gen AI & DevOps Engineer. Building scalable web apps, AI systems, and cloud infrastructure.",
    siteName: "Mayank Verma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Verma | Full Stack, Gen AI & DevOps Engineer",
    description:
      "Portfolio of Mayank Verma — Full Stack, Gen AI & DevOps Engineer. Building scalable web apps, AI systems, and cloud infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mayank Verma",
  url: SITE_URL,
  jobTitle: "Full Stack, Gen AI & DevOps Engineer",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Indian Institute of Information Technology Kottayam",
  },
  knowsAbout: [
    "Full Stack Web Development",
    "Generative AI & RAG Systems",
    "DevOps & Infrastructure",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Docker",
    "Terraform",
    "Competitive Programming",
  ],
  sameAs: [
    "https://github.com/MayankV004",
    "https://www.linkedin.com/in/mayankverma2027",
    "https://leetcode.com/Mayank004/",
    "https://codeforces.com/profile/Mayank004",
    "https://www.geeksforgeeks.org/profile/streamliner?tab=overview",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.classList.toggle("dark",t==="dark");var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute("content",t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Provider>
          <Header />
          {children}
        </Provider>
      </body>
    </html>
  );
}
