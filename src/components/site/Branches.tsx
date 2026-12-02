import { Icon } from "@/components/site/Icons";
import { SectionHeading } from "@/components/site/ui";
import { branches } from "@/lib/branches";
import { clinic } from "@/lib/clinic";

/** Şubeler: gömülü harita, adres, telefon, saat ve yol tarifi. */
export function BranchesSection({
  className = "pb-16 sm:pb-20",
}: {
  className?: string;
}) {
  return (
    <section id="subeler" className={`scroll-mt-24 ${className}`}>
      <div className="container-x">
        <SectionHeading
          eyebrow="Şubelerimiz"
          title="Yalova ve Karamürsel'de hizmetinizdeyiz"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {branches.map((b) => (
            <article key={b.id} className="card overflow-hidden">
              <iframe
                src={b.embedUrl}
                title={`${clinic.name} ${b.title} konumu`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 sm:h-80"
              />
              <div className="grid gap-4 p-6">
                <h3 className="text-lg font-extrabold text-brand-800">
                  {b.title}
                </h3>
                <ul className="grid gap-3 text-sm text-ink-500">
                  <li className="flex gap-3">
                    <Icon name="pin" className="mt-0.5 size-4.5 shrink-0 text-aqua-600" />
                    <span>
                      {b.street}
                      <br />
                      {b.postalCode} {b.district} / {b.city}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Icon name="phone" className="mt-0.5 size-4.5 shrink-0 text-aqua-600" />
                    <a href={b.phone.href} className="font-semibold text-brand-800 hover:text-aqua-600">
                      {b.phone.display}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Icon name="clock" className="mt-0.5 size-4.5 shrink-0 text-aqua-600" />
                    <span>{b.hoursSummary}</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={b.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Icon name="arrowUpRight" className="size-4" />
                    Yol tarifi al
                  </a>
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Haritada aç
                  </a>
                  {b.instagram ? (
                    <a
                      href={b.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Icon name="instagram" className="size-4" />
                      Instagram
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-400">
          Haritalar Google Maps üzerinden yüklenir.
        </p>
      </div>
    </section>
  );
}
