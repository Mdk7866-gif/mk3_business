import type { Metadata } from "next";
import ContactActions from "@/components/ContactActions";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quotation | POP, Gypsum & False Ceilings",
  description: "Service quotation and contact details for POP, gypsum and false-ceiling work in Ahmedabad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <ContactActions />
      </body>
    </html>
  );
}
