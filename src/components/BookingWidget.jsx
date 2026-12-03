import { useState } from 'react'

const WHATSAPP_NUMBER = '917875736666'

const tabs = [
  { id: 'local', label: 'Local' },
  { id: 'airport', label: 'Airport Transfer' },
  { id: 'outstation', label: 'Outstation' },
  { id: 'one-way', label: 'One Way' },
]

const initialForm = {
  pickup: '',
  drop: '',
  date: '',
}

export default function BookingWidget() {
  const [activeTab, setActiveTab] = useState('local')
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    setErrors((current) => ({
      ...current,
      [field]: '',
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!form.pickup.trim()) {
      nextErrors.pickup = 'Please enter your pickup location.'
    }

    if (!form.drop.trim()) {
      nextErrors.drop = 'Please enter your drop location.'
    }

    if (!form.date) {
      nextErrors.date = 'Please select your pickup date.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const selectedTab =
      tabs.find((tab) => tab.id === activeTab)?.label || 'Local'

    const message = [
      'Hello Synergy Travels, I would like to book a cab.',
      '',
      `Trip Type: ${selectedTab}`,
      `Pickup: ${form.pickup.trim()}`,
      `Drop: ${form.drop.trim()}`,
      `Date: ${form.date}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      id="booking"
      className="mt-14 scroll-mt-24 sm:mt-16 lg:mt-20"
    >
      <div className="rounded-3xl border border-white/20 bg-white p-4 shadow-2xl shadow-slate-950/30 sm:p-6 lg:p-7">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            Plan your ride
          </p>

          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Get a Cab Fare on WhatsApp
          </h2>
        </div>

        <div
          className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1 sm:grid-cols-4"
          role="tablist"
          aria-label="Trip type"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'min-h-11 rounded-xl px-3 py-2 text-xs font-bold transition-all duration-200 sm:text-sm',
                  isActive
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950',
                ].join(' ')}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-4 lg:grid-cols-[1fr_1fr_0.8fr_auto]"
        >
          <Field
            id="pickup"
            label="Pickup Location"
            placeholder="Enter pickup location"
            value={form.pickup}
            error={errors.pickup}
            onChange={(value) => updateField('pickup', value)}
          />

          <Field
            id="drop"
            label="Drop Location"
            placeholder="Enter drop location"
            value={form.drop}
            error={errors.drop}
            onChange={(value) => updateField('drop', value)}
          />

          <Field
            id="pickup-date"
            label="Pickup Date"
            type="date"
            value={form.date}
            error={errors.date}
            onChange={(value) => updateField('date', value)}
          />

          <div className="flex items-end">
            <button
              type="submit"
              data-track="booking-submit"
              className="min-h-12 w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] lg:min-w-52"
            >
              Get Fare on WhatsApp
            </button>
          </div>
        </form>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          No live availability search. Your request opens WhatsApp with the
          details above so our team can confirm the latest fare.
        </p>
      </div>
    </div>
  )
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
  value,
  error,
  onChange,
}) {
  const errorId = `${id}-error`

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-bold text-slate-800"
      >
        {label}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={[
          'min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400',
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100'
            : 'border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100',
        ].join(' ')}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  )
}