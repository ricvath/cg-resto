import { useLanguage } from "@/contexts/LanguageContext";

const bookingUrl = "https://widget.thefork.com/en-GB/a268eafa-2b04-408f-873e-f54390fb3fdd?step=pax&utm_source=cortesgarden.com&date=2026-12-31";

export function NewYearsEvePromotion({ showPoster = false }: { showPoster?: boolean }) {
  const { language } = useLanguage();
  const english = language === "en";
  const title = english ? "New Year’s Eve Party" : "Fiesta de Nochevieja";

  return (
    <section className={showPoster
      ? "mx-auto mb-12 grid max-w-4xl items-center gap-8 border border-[#bca375] bg-[#211b17] p-5 text-[#fff4de] sm:p-8 md:grid-cols-[minmax(0,320px)_1fr]"
      : "shrink-0 border-y border-[#bca375] bg-[#211b17] px-4 py-5 text-center text-[#fff4de] sm:py-7"}>
      {showPoster && (
        <img src="/events/new-years-eve-2026.jpg" alt={title} width={778} height={1100} className="mx-auto h-auto w-full max-w-[320px]" />
      )}
      <div className={showPoster ? "text-center md:text-left" : undefined}>
        <p className="text-sm font-medium text-[#e9c580]">
          {english ? "Thursday, 31 December 2026 · 8 pm–2 am" : "Jueves, 31 de diciembre de 2026 · 20:00–02:00"}
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium sm:text-4xl">{title}</h2>
        <p className="mt-2 text-sm sm:text-base">
          {english ? "Complimentary welcome drink · Live DJ · Fire show" : "Bebida de bienvenida gratis · DJ en directo · Espectáculo de fuego"}
        </p>
        {showPoster && <p className="mt-3 text-sm">Cortes Garden · Urb. La Dama de Noche, Bloque 15, 29660 Marbella</p>}
        <a href={bookingUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center bg-[#e9c580] px-6 py-2 text-sm font-semibold text-[#211b17] hover:bg-[#f5d69b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9c580]">
          {english ? "Book a table" : "Reserva tu mesa"}
        </a>
      </div>
    </section>
  );
}
