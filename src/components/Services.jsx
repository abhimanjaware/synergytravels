import services from '../data/services'

const icons = {
  city: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M3 21h18" />
      <path d="M5 21V9l7-4 7 4v12" />
      <path d="M9 21v-4h6v4" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </svg>
  ),

  route: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6H11a5 5 0 0 1 5 5v2a5 5 0 0 0 5 5" />
    </svg>
  ),

  plane: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <path d="m3 12 18-6-6 18-3-8-9-4Z" />
      <path d="m12 16 4-8" />
    </svg>
  ),

  temple: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M3 21h18" />
      <path d="M5 18h14" />
      <path d="M7 18v-6h10v6" />
      <path d="M4 12h16" />
      <path d="m6 9 6-5 6 5" />
      <path d="M10 12v6M14 12v6" />
    </svg>
  ),

  briefcase: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18M10 12v2h4v-2" />
    </svg>
  ),

  camera: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M4 7h4l1.5-2h5L16 7h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  ),
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            Our Services
          </p>

          <h2
            id="services-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
          >
            Travel services built around your journey
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            From local Nashik rides to airport transfers, outstation travel,
            pilgrimage trips, and sightseeing, choose the service that fits
            your journey.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus-visible:-translate-y-1"
            >
              <div className="grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {icons[service.icon]}
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-950">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {service.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600">
                Explore service
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}