import type { Metadata } from "next";
import { config } from "@/data/config";
import BusinessPage from "@/components/business-page";

const title = "Siti web per attività in Calabria";
const description =
    "Siti, negozi online e app per chi ha un'attività in Calabria. Guarda i lavori già online e chiedi un preventivo gratis a Dario Elia.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/siti-web" },
    openGraph: {
        title: `${title} — ${config.author}`,
        description,
        url: "/siti-web",
        siteName: config.author,
        locale: "it_IT",
        type: "website",
        // definendo openGraph qui, Next non eredita più l'immagine della home: va ripetuta
        images: ["/opengraph-image"],
    },
};

export default function SitiWebPage() {
    return <BusinessPage />;
}
