import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "../src/store/Provider";

export const metadata: Metadata = {
  title: "RSI 数据平台",
  description: "数据编排与流程执行",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
