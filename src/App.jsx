import Navbar from './components/Navbar'

export default function App() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950">
        <section className="flex min-h-screen items-center justify-center px-6">
          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Synergy Travels
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Nashik&apos;s Trusted Travel Partner
            </h1>
          </div>
        </section>
      </main>
    </>
  )
}