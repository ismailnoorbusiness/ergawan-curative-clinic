import { BadgeCheck, MapPin, MessageCircle, Phone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import { telHref } from "@/lib/clinic";

const DOCTOR_IMAGE =
  "https://base44.app/api/apps/6aef8119b05db231bc90d6cf/files/mp/public/6aef8119b05db231bc90d6cf/755475f63e181600ec7b66e2cfa848d4_e477fd79181d62f982d62be7437f5a8e_image.png";
const PHONE = "+93 77 793 1003";
const WHATSAPP = `https://wa.me/93777931003?text=${encodeURIComponent(
  "Hello Arghawan Curative Clinic, I would like to book an appointment with Dr. Rahmat Shah Babak.",
)}`;

export default function DoctorAnnouncement() {
  const { t } = useI18n();
  const call = telHref(PHONE);

  return (
    <section id="doctor" className="container-site py-16 md:py-20">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-primary p-8 text-primary-foreground md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-2xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {t("doctor.badge")}
              </span>
              <div className="mt-7 overflow-hidden rounded-2xl border border-white/15">
                <Image
                  src={DOCTOR_IMAGE}
                  alt={t("doctor.name")}
                  className="aspect-[5/4] w-full"
                  fittingType="fill"
                  focalPointX={0.5}
                  focalPointY={0.28}
                />
              </div>
              <h3 className="mt-5 font-heading text-2xl leading-snug">{t("doctor.name")}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-primary-foreground/70">
                <Stethoscope className="h-4 w-4 shrink-0 text-accent" />
                {t("doctor.role")}
              </p>
            </div>
            <div className="relative border-t border-white/10 pt-5">
              <p dir="rtl" lang="fa" className="font-heading text-base leading-relaxed text-primary-foreground/90">
                {t("doctor.clinicFa")}
              </p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] text-primary-foreground/50">
                {t("doctor.clinicEn")}
              </p>
            </div>
          </div>

          <div className="p-8 md:p-10">
            <span className="eyebrow">
              <BadgeCheck className="h-3.5 w-3.5 text-accent" />
              {t("doctor.eyebrow")}
            </span>
            <h2 className="display-title mt-3 text-[clamp(1.55rem,1.1rem+1.5vw,2.15rem)] leading-[1.2] text-primary">
              {t("doctor.headline")}
            </h2>
            <p className="mt-4 text-[0.975rem] leading-relaxed text-muted-foreground">{t("doctor.notice")}</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-secondary/60 p-4">
                <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                  {t("doctor.addressLabel")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{t("doctor.address")}</p>
              </div>
              <div className="rounded-2xl border border-accent/30 bg-accent/5 p-4">
                <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" />
                  {t("doctor.phoneLabel")}
                </p>
                <a
                  href={call}
                  dir="ltr"
                  className="mt-2 inline-block font-heading text-xl text-primary transition-colors hover:text-accent"
                >
                  {PHONE}
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6 text-[0.95rem]">
                <a href={call}>
                  <Phone className="h-4 w-4" />
                  {t("doctor.call")}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-primary/20 px-6 text-[0.95rem]"
              >
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 text-accent" />
                  {t("doctor.whatsapp")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}