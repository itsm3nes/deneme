import { clinic } from "@/lib/clinic";

/**
 * Klinik şubeleri.
 *
 * Yalova (merkez) şubesinin bilgileri `content/clinic.json` dosyasından,
 * yani yönetim panelinden gelir. Karamürsel şubesi şimdilik burada tanımlıdır;
 * bilgileri değişirse bu dosyayı güncelleyin.
 */

export type Branch = {
  id: string;
  /** Kısa ad: "Yalova", "Karamürsel" */
  name: string;
  /** Kartlarda görünen başlık */
  title: string;
  street: string;
  district: string;
  city: string;
  postalCode: string;
  phone: { display: string; href: string; intl: string };
  email: string;
  hoursSummary: string;
  geo: { lat: number; lng: number };
  /** Google Haritalar'da işletme kaydını açan bağlantı */
  mapsUrl: string;
  /** Yol tarifi bağlantısı */
  directionsUrl: string;
  /** Gömülü harita (iframe) adresi */
  embedUrl: string;
  instagram?: string;
};

const embed = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed&hl=tr&z=16`;

const yalova: Branch = {
  id: "yalova",
  name: "Yalova",
  title: "Yalova Şubesi",
  street: clinic.address.street,
  district: clinic.address.district,
  city: clinic.address.city,
  postalCode: clinic.address.postalCode,
  phone: clinic.phone,
  email: clinic.email,
  hoursSummary: clinic.hours.summary,
  geo: { lat: clinic.address.geo.lat, lng: clinic.address.geo.lng },
  mapsUrl: clinic.address.mapsUrl,
  directionsUrl: clinic.address.directionsUrl,
  embedUrl: embed(
    "Meva Ağız ve Diş Sağlığı Polikliniği, Bayraktepe Mah. Şehit Ömer Faydalı Cad. No:77/A Yalova",
  ),
  instagram: clinic.social.instagram,
};

const KARAMURSEL_PLACE_ID = "ChIJhSepawAXyxQRnBNTfXR5xbM";
const KARAMURSEL_QUERY = "Meva Ağız ve Diş Sağlığı Polikliniği Karamürsel";

const karamursel: Branch = {
  id: "karamursel",
  name: "Karamürsel",
  title: "Karamürsel Şubesi",
  street: "4 Temmuz Mah. Mehmet Akif Ersoy Bulvarı No: 56/A",
  district: "Karamürsel",
  city: "Kocaeli",
  postalCode: "41500",
  phone: {
    display: "0262 502 16 41",
    href: "tel:+902625021641",
    intl: "+902625021641",
  },
  email: "mevadis41@gmail.com",
  hoursSummary: "10:00 – 20:00",
  geo: { lat: 40.6927183, lng: 29.6172534 },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    KARAMURSEL_QUERY,
  )}&query_place_id=${KARAMURSEL_PLACE_ID}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    KARAMURSEL_QUERY,
  )}&destination_place_id=${KARAMURSEL_PLACE_ID}`,
  embedUrl: embed(
    "Meva Ağız ve Diş Sağlığı Polikliniği, Eski İzmit Cd. No:56/A, 41500 Karamürsel/Kocaeli",
  ),
  instagram: "https://www.instagram.com/mevadiskaramursel/",
};

export const branches: Branch[] = [yalova, karamursel];
