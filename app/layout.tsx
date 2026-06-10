import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "موروث | منصة مبادرة موروث",
  description:
    "منصة عربية حديثة تعرض حكايات التراث السعودي ومشاريع مبادرة موروث بأسلوب تفاعلي وبسيط.",
  metadataBase: new URL("https://morothksa.org"),
  openGraph: {
    title: "موروث | حيث تلتقي حكايات الأمس بإلهام المستقبل",
    description:
      "رحلة لاكتشاف القصص والعادات والتجارب التي شكلت هوية مجتمعنا ونقلها للأجيال القادمة بأسلوب حديث.",
    url: "https://morothksa.org",
    siteName: "موروث",
    locale: "ar_SA",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
