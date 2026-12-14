import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@shared/styles/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "nhỏ yêu quái bận tu luyện",
  description: "𓇢𓆸𓋼𖡼𖤣𖥧𖡼𓋼𖤣𖥧𓋼𓍊 studying chinese",
  metadataBase: new URL("https://ussh-hk5-neon.vercel.app/"),
  // openGraph: {
  //   images:
  //     "https://res.cloudinary.com/dpzkswl8u/image/upload/v1706692565/avatar_2025_aywrf7.png",
  // },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.1.0/style.css"
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
