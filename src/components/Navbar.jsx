import { useEffect, useRef, useState } from 'react'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Tour Packages', href: '/tour-packages/' },
  { label: 'Fleet', href: '/fleet/' },
  { label: 'Contact', href: '/contact/' },
]

const PHONE = '+917875736666'

function handleBookNow() {
  const bookingSection = document.getElementById('booking')

  if (window.location.pathname === '/' && bookingSection) {
    bookingSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    return
  }

  window.location.href = '/contact/'
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const sentinel = document.createElement('div')

    sentinel.setAttribute('aria-hidden', 'true')
    sentinel.style.position = 'absolute'
    sentinel.style.top = '72px'
    sentinel.style.left = '0'
    sentinel.style.width = '1px'
    sentinel.style.height = '1px'
    sentinel.style.pointerEvents = 'none'

    document.body.prepend(sentinel)

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting)
      },
      {
        threshold: 0,
      },
    )

    observer.observe(sentinel)

    return () => {
      observer.disconnect()
      sentinel.remove()
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen || !menuRef.current) {
      return undefined
    }

    const focusableElements = menuRef.current.querySelectorAll(
      'a[href], button:not([disabled])',
    )

    if (!focusableElements.length) {
      return undefined
    }

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleFocusTrap = (event) => {
      if (event.key !== 'Tab') {
        return
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    menuRef.current.addEventListener('keydown', handleFocusTrap)

    firstElement.focus()

    return () => {
      menuRef.current?.removeEventListener('keydown', handleFocusTrap)
    }
  }, [isMenuOpen])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
        isScrolled
          ? 'bg-white shadow-sm'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="/"
className={[
  'shrink-0 text-xl font-extrabold tracking-tight transition-colors duration-300',
  isScrolled ? 'text-slate-950' : 'text-white',
].join(' ')}          aria-label="Synergy Travels home"
        >
          Synergy
          <span className={isScrolled ? 'text-blue-600' : 'text-blue-400'}>
            Travels
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={[
                'text-sm font-semibold transition-colors duration-200',
                isScrolled
                  ? 'text-slate-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-200',
              ].join(' ')}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE}`}
            data-track="call"
            className={[
              'rounded-full px-4 py-3 text-sm font-bold transition-colors duration-200',
              isScrolled
                ? 'text-slate-800 hover:text-blue-600'
                : 'text-white hover:text-blue-200',
            ].join(' ')}
          >
            Call Now +91 78757 36666
          </a>

          <button
            type="button"
            onClick={handleBookNow}
            data-track="book-now"
            className="min-h-11 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
          >
            Book Now
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${PHONE}`}
            aria-label="Call Synergy Travels"
            data-track="call"
            className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={handleBookNow}
            data-track="book-now"
            className="min-h-11 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
          >
            Book
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className={[
              'grid size-11 place-items-center rounded-full border transition-colors',
              isScrolled
                ? 'border-slate-300 text-slate-900 hover:bg-slate-100'
                : 'border-white/30 text-white hover:bg-white/10',
            ].join(' ')}
          >
            <span className="sr-only">Menu</span>

            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="fixed inset-0 z-[60] bg-white lg:hidden"
        >
          <div className="flex h-[72px] items-center justify-between border-b border-slate-200 px-4">
            <a
              href="/"
              onClick={closeMenu}
              className="text-xl font-extrabold tracking-tight text-slate-950"
            >
              Synergy
              <span className="text-blue-600">Travels</span>
            </a>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="grid size-11 place-items-center rounded-full border border-slate-200 text-slate-900"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="flex min-h-[calc(100vh-72px)] flex-col justify-between px-6 py-8">
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-slate-100 py-5 text-2xl font-bold text-slate-900 transition-colors hover:text-blue-600"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${PHONE}`}
                data-track="call"
                className="flex min-h-12 items-center justify-center rounded-full border border-slate-200 px-5 py-3 font-bold text-slate-900"
              >
                Call Now
              </a>

              <button
                type="button"
                onClick={() => {
                  closeMenu()
                  handleBookNow()
                }}
                data-track="book-now"
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-blue-600 px-5 py-3 font-bold text-white"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}