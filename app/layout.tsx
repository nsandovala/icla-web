import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "ICLA Valparaíso — Iglesia de Cristo Latinoamericana",
    description:
        "Iglesia de Cristo Latinoamericana en Valparaíso. Una comunidad de fe, amor y servicio. Únete a nuestras reuniones presenciales y en línea.",
    keywords: [
        "ICLA",
        "Valparaíso",
        "Iglesia",
        "Cristo",
        "Latinoamericana",
        "iglesia evangélica",
        "culto",
        "transmisión en vivo",
    ],
    openGraph: {
        title: "ICLA Valparaíso — Iglesia de Cristo Latinoamericana",
        description:
            "Una comunidad de fe, amor y servicio en Valparaíso, Chile.",
        type: "website",
        locale: "es_CL",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es" className={inter.variable}>
            <body>{children}</body>
        </html>
    );
}