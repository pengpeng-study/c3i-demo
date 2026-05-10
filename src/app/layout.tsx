import type { Metadata } from "next"
import { ThemeProvider } from "@/lib/theme-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "教育安全事件处置平台 · 一屏总览",
  description: "教育安全事件处置平台展示大屏",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased" data-theme="warm" data-accent="blue">
      <body
        className="min-h-full flex flex-col font-sans"
        style={{
          backgroundColor: "var(--bg-primary)",
          color: "var(--text-primary)",
          transition: "background-color 0.3s, color 0.3s",
        }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
