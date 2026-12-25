import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ErpProvider } from "@/lib/store/erp-store";
import { AuthProvider } from "@/lib/store/auth-store";
import { ToastProvider } from "@/lib/store/toast-store";
import { Toaster } from "@/components/ui/toaster";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NETICKS — Every Business. One System.",
  description:
    "Intelligent Enterprise Management Platform — A product by Citrine Technologies (www.neticks.in).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('erp_theme') === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
        <ToastProvider>
          <AuthProvider>
            <ErpProvider>
              {children}
              <Toaster />
            </ErpProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
