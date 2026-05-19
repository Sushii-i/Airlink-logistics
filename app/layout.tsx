import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AirLink - 智能航空货运管理平台',
  description: '革新航空物流，AI 监控 + 区块链追踪，实时掌握每一件货物。',
  viewport: 'width=device-width, initial-scale=1.0',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%2300d9ff'>✈</text></svg>" />
      </head>
      <body>
        {children}
        <script src="/scroll-animation.js" defer></script>
      </body>
    </html>
  );
}
