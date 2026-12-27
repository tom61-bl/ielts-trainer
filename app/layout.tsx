import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/site/Header";
import { Shell } from "@/components/site/Shell";
import { publicPath } from "@/lib/content";
import { site } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#141a17" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.liveUrl),
  title: {
    default: "雅思真题在线 · IELTS Trainer — 试卷排版听说读写训练站",
    template: "%s · 雅思真题在线",
  },
  description:
    "按真题试卷排版练习雅思听力、阅读、写作与翻译。内置原创模拟卷、题号音频锚点跳转、划词英式发音、四色荧光笔、整句中译与 Markdown 私有卷导入，零付费墙、纯浏览器本地运行。",
  keywords: [
    "IELTS",
    "IELTS Trainer",
    "雅思练习",
    "雅思模拟题",
    "雅思听力",
    "雅思阅读",
    "雅思写作",
    "Next.js",
  ],
  authors: [{ name: "tom61-bl", url: "https://github.com/tom61-bl" }],
  manifest: publicPath("/manifest.json"),
  icons: {
    icon: publicPath("/icon-192.png"),
    apple: publicPath("/icon-192.png"),
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: site.liveUrl,
    siteName: `${site.name} (${site.enName})`,
    title: "雅思真题在线 · IELTS Trainer — 试卷排版听说读写训练站",
    description:
      "开源雅思考试排版训练工作台：听力题号锚点跳转、阅读分栏做题、写作双栏稿纸、段落精译、划词发音与四色批注，零付费墙、100% 浏览器本地隐私存储。",
    images: [
      {
        url: publicPath("/icon-512.png"),
        width: 512,
        height: 512,
        alt: "IELTS Trainer — 雅思真题在线",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Trainer · 雅思真题在线",
    description:
      "Exam-layout IELTS Listening, Reading, Writing & Translation studio with synced audio anchors, instant word lookup & TTS, and local-first privacy.",
  },
};

const themeBoot = `try{var p=JSON.parse(localStorage.getItem('ielts:prefs')||'{}');if(p.theme&&p.theme!=='light')document.documentElement.setAttribute('data-theme',p.theme);}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <Providers>
          <Header />
          <Shell>{children}</Shell>
        </Providers>
      </body>
    </html>
  );
}
