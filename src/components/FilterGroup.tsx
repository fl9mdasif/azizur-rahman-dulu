'use client'

type Props = {
  label: string
  options: { value: string; text: string }[]
  value: string
  onChange: (value: string) => void
}

export function FilterGroup({ label, options, value, onChange }: Props) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="float-left mr-3 font-semibold">{label}</legend>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`min-h-11 cursor-pointer border border-green px-4 transition-colors ${
            option.value === value ? 'bg-green text-paper' : 'hover:bg-rule'
          }`}
        >
          {option.text}
        </button>
      ))}
    </fieldset>
  )
}
