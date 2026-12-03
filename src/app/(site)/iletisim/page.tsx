import type { Metadata } from "next";
import { AppointmentForm } from "@/components/site/AppointmentForm";
import { BranchesSection } from "@/components/site/Branches";
import { Icon } from "@/components/site/Icons";
import { PageHero, SectionHeading } from "@/components/site/ui";
import { branches } from "@/lib/branches";
import { clinic, whatsappLink } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Meva Ağız ve Diş Sağlığı Polikliniği Yalova ve Karamürsel şubeleri: adres, telefon, çalışma saatleri, harita ve yol tarifi.",
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Bize ulaşın"
        description="Randevu, tedavi bilgisi ya da yol tarifi için aşağıdaki kanallardan bize ulaşabilirsiniz."
        breadcrumbs={[{ label: "İletişim" }]}
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          {/* Bilgi sütunu */}
          <div className="grid content-start gap-4">
            <a href="#subeler" className="card card-hover flex gap-4 p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                <Icon name="pin" className="size-5" />
              </span>
              <span className="grid gap-3">
                {branches.map((b) => (
                  <span key={b.id}>
                    <span className="block text-sm font-bold text-brand-800">
                      {b.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">
                      {b.street}
                      <br />
                      {b.postalCode} {b.district} / {b.city}
                    </span>
                  </span>
                ))}
              </span>
            </a>

            <div className="card flex gap-4 p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                <Icon name="phone" className="size-5" />
              </span>
              <span className="grid gap-2">
                <span className="block text-sm font-bold text-brand-800">
                  Telefon
                </span>
                {branches.map((b) => (
                  <a
                    key={b.id}
                    href={b.phone.href}
                    className="flex flex-wrap items-baseline gap-x-2"
                  >
                    <span className="text-lg font-extrabold text-aqua-600 hover:text-aqua-700">
                      {b.phone.display}
                    </span>
                    <span className="text-xs text-ink-400">{b.name}</span>
                  </a>
                ))}
              </span>
            </div>

            <a
              href={whatsappLink("Merhaba, bilgi almak istiyorum.")}
              target="_blank"
              rel="noreferrer"
              className="card card-hover flex gap-4 p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                <Icon name="whatsapp" className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-brand-800">
                  WhatsApp
                </span>
                <span className="mt-1 block text-sm text-ink-500">
                  Mesaj göndererek bilgi alabilirsiniz
                </span>
              </span>
            </a>

            <a
              href={`mailto:${clinic.email}`}
              className="card card-hover flex gap-4 p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                <Icon name="mail" className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-brand-800">
                  E-posta
                </span>
                <span className="mt-1 block truncate text-sm text-ink-500">
                  {clinic.email}
                </span>
              </span>
            </a>

            <div className="card p-5">
              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                  <Icon name="clock" className="size-5" />
                </span>
                <div className="w-full">
                  <p className="text-sm font-bold text-brand-800">
                    Çalışma saatleri · Yalova
                  </p>
                  <dl className="mt-3 grid gap-2 text-sm">
                    {clinic.hours.weekly.map((day) => (
                      <div
                        key={day.day}
                        className="flex items-center justify-between gap-4 border-b border-ink-100 pb-2 last:border-0 last:pb-0"
                      >
                        <dt className="text-ink-500">{day.day}</dt>
                        <dd
                          className={
                            day.open
                              ? "font-semibold text-brand-800"
                              : "font-semibold text-ink-400"
                          }
                        >
                          {day.open ? `${day.open} – ${day.close}` : "Kapalı"}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="hint">{clinic.hours.note}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={clinic.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm flex-1"
              >
                <Icon name="instagram" className="size-4" />
                Instagram
              </a>
              <a
                href={clinic.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm flex-1"
              >
                <Icon name="facebook" className="size-4" />
                Facebook
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="card p-6 sm:p-8">
            <SectionHeading
              align="left"
              eyebrow="Randevu talebi"
              title="Formu doldurun, sizi arayalım"
            />
            <div className="mt-8">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      <BranchesSection />
    </>
  );
}
