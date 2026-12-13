/* eslint-disable @next/next/no-head-element -- App Router document head contains only the pre-paint theme script, not managed metadata. */
import type { Metadata } from "next";
import localFont from "next/font/local";
import katex from "katex";
import { themeBeforePaint } from "@/lib/theme";
import { InitialLocale } from "./ui";
import { InitialTheme } from "./theme-picker";
import "@/app/tokens.css";
import "@/app/globals.css";
import "@/app/discovery.css";
import "@/app/learning.css";
import "@/app/components.css";
import "@/app/topic.css";
import "@/app/public-catalog.css";
import "@/app/question-support.css";
import "@/app/dashboards.css";
import "@/app/student-dashboard.css";
import "@/app/student-navigation.css";
import "@/app/teacher-dashboard.css";
import "@/app/teacher-review.css";
import "@/app/admin-dashboard.css";
import "@/app/report-error.css";
import "@/app/authoring.css";
import "@/app/teacher-submissions.css";
import "@/app/teacher-task-preview.css";
import "../../public/platform-statistics.css";
import "katex/dist/katex.min.css";
export const siteMetadata: Metadata = { title: "Maths4U — Learn, practise, progress", description: "Mathematics courses, practice, class assignments and progress in one place.", icons: { icon: "/favicon.svg" } };
const inter = localFont({ src: "../app/fonts/InterVariable.woff2", variable: "--font-inter", weight: "100 900", display: "swap", adjustFontFallback: "Arial" });
// Render the shared sample once on the server. No client-side KaTeX is needed.
const formula = <span dangerouslySetInnerHTML={{ __html: katex.renderToString("y=x^2", { output: "html" }) }}/>;
export function SiteDocument({ children, locale }: { children: React.ReactNode; locale: "en" | "ru" }) {
  return <html lang={locale} className={inter.variable} suppressHydrationWarning><head><script id="theme-before-paint" dangerouslySetInnerHTML={{ __html: themeBeforePaint }} /></head><body><InitialLocale locale={locale}><InitialTheme theme="system" formula={formula}>{children}</InitialTheme></InitialLocale></body></html>;
}
