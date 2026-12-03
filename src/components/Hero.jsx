import BookingWidget from './BookingWidget'

const WHATSAPP_NUMBER = '917875736666'

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    'Hello Synergy Travels, I would like to book a cab.'
  )

  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Hero background */}
      <div className="absolute inset-0">
        <img
          src="/images/nashik-cab-service-innova-crysta.webp"
          alt="Innova Crysta cab service in Nashik"
          width="1920"
          height="1080"
          fetchPriority="high"
          loading="eager"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/65" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-blue-400"
            />
            Serving Nashik since 2015
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Nashik&apos;s Most Trusted Cab &amp; Travel Service
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Synergy Travels provides reliable cab and taxi service in Nashik
            for city rides, airport transfers, outstation journeys and
            pilgrimage trips.
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            From city rides to Shirdi darshan — comfortable, on-time, and
            affordable.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              data-track="book-now"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl active:scale-[0.98]"
            >
              Book a Ride
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-white/20 active:scale-[0.98]"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            <TrustChip value="10,000+" label="Happy Passengers" />
            <TrustChip value="50+" label="Verified Drivers" />
            <TrustChip value="24/7" label="Available" />
            <TrustChip value="9+ Years" label="Serving Nashik" />
          </div>
        </div>

        <BookingWidget />
      </div>
    </section>
  )
}

function TrustChip({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
      <p className="text-lg font-extrabold text-white sm:text-xl">{value}</p>
      <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
        {label}
      </p>
    </div>
  )
}