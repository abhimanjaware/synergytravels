const trustPoints = [
  {
    title: 'Safe & Secure Travel',
    description: 'Travel with confidence',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-6"
      >
        <path d="M12 3 5 6v5c0 4.5 2.9 8.5 7 10 4.1-1.5 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Affordable Pricing',
    description: 'Fair fares for your journey',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-6"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M15 8.5c-.7-.7-1.7-1-2.8-1-1.6 0-2.7.8-2.7 2 0 3 5.5 1.2 5.5 4 0 1.2-1.1 2-2.8 2-1.2 0-2.2-.4-2.9-1.1M12 5.5v13" />
      </svg>
    ),
  },
  {
    title: 'Experienced Drivers',
    description: '50+ verified drivers',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-6"
      >
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c.6-3.5 3.1-5.5 7-5.5s6.4 2 7 5.5" />
        <path d="M18 5.5a2.5 2.5 0 0 1 0 5" />
        <path d="M19 14.5c1.8.8 2.9 2.4 3 4.5" />
      </svg>
    ),
  },
  {
    title: '24/7 Customer Support',
    description: 'Booking & support via call/WhatsApp',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-6"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
]

export default function TrustBar() {
  return (
    <section
      aria-label="Why choose Synergy Travels"
      className="border-y border-slate-200 bg-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {trustPoints.map((point, index) => (
          <div
            key={point.title}
            className={[
              'flex items-center gap-3 px-4 py-5 sm:px-6 sm:py-6',
              index < 2 ? 'border-b border-slate-200 lg:border-b-0' : '',
              index % 2 === 0 ? 'border-r border-slate-200' : '',
              index < 3 ? 'lg:border-r' : 'lg:border-r-0',
            ].join(' ')}
          >
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
              {point.icon}
            </div>

            <div className="min-w-0">
              <h2 className="text-sm font-bold leading-5 text-slate-900 sm:text-base">
                {point.title}
              </h2>

              <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
                {point.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}