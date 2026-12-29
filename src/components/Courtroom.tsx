'use client'

import { type KeyboardEvent, useId, useRef, useState } from 'react'

import type { Dictionary } from '@/lib/i18n'

const seats = ['bench', 'prosecution', 'defence'] as const
type Seat = (typeof seats)[number]
type Box = readonly [x: number, y: number, width: number, height: number]

type Props = {
  labels: Dictionary['courtroom']
  content: Record<Seat, { title: string; body: string }>
}

// Geometry of the plan, in units of a 640 by 480 drawing.
// The boxes are 102 high so that they stay 44px tall on the smallest phones.
const plan: Record<Seat, { box: Box; seat: readonly [number, number]; sight: string }> = {
  bench: { box: [190, 50, 260, 102], seat: [320, 28], sight: 'M320 152 L500 184' },
  prosecution: { box: [56, 236, 208, 102], seat: [160, 360], sight: 'M160 236 L500 194' },
  defence: { box: [376, 236, 208, 102], seat: [480, 360], sight: 'M480 236 L526 208' },
}

const place = ([x, y, w, h]: Box) => ({
  left: `${(x / 640) * 100}%`,
  top: `${(y / 480) * 100}%`,
  width: `${(w / 640) * 100}%`,
  height: `${(h / 480) * 100}%`,
})

export function Courtroom({ labels, content }: Props) {
  const [active, setActive] = useState<Seat>('bench')
  const tabs = useRef<Partial<Record<Seat, HTMLButtonElement | null>>>({})
  const id = useId()

  const onKeyDown = (event: KeyboardEvent) => {
    const index = seats.indexOf(active)
    const last = seats.length - 1
    let next: number
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = index === last ? 0 : index + 1
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        next = index === 0 ? last : index - 1
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = last
        break
      default:
        return
    }
    event.preventDefault()
    setActive(seats[next])
    tabs.current[seats[next]]?.focus()
  }

  const [x, y] = plan[active].seat

  return (
    <div>
      <div className="relative aspect-[4/3] w-full">
        <svg aria-hidden="true" viewBox="0 0 640 480" className="absolute inset-0 size-full" fill="none">
          {/* Walls, with the public door open at the back */}
          <path className="draw" d="M270 474 H6 V6 H634 V474 H370" stroke="var(--color-green)" strokeWidth="4" />
          {/* The raised platform under the bench */}
          <path className="draw" d="M150 8 V176 H490 V8 M162 8 V164 H478 V8" stroke="var(--color-rule)" strokeWidth="2" />
          {/* Rail between the court and the public */}
          <path d="M6 392 H264 M376 392 H634" stroke="var(--color-rule)" strokeWidth="2" />
          {seats.map((seat) => (
            <path
              key={seat}
              className="sight-line"
              d={plan[seat].sight}
              stroke="var(--color-file)"
              strokeWidth="2.5"
              strokeDasharray="3 8"
              strokeLinecap="round"
              opacity={seat === active ? 1 : 0}
            />
          ))}
          {seats.map((seat) => (
            <circle
              key={seat}
              cx={plan[seat].seat[0]}
              cy={plan[seat].seat[1]}
              r="12"
              fill="var(--color-paper)"
              stroke="var(--color-green)"
              strokeWidth="2"
            />
          ))}
        </svg>
        {/* The moving layer is as large as the plan, so its percentages match; the outer one clips it. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span
            className="seat-marker absolute inset-0"
            style={{ translate: `${(x / 640) * 100}% ${(y / 480) * 100}%` }}
          >
            <span className="absolute top-0 left-0 aspect-square w-[4.4%] -translate-1/2 rounded-full bg-file" />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="absolute grid place-items-center border border-green/50 text-xs leading-none sm:text-sm"
          style={place([500, 162, 92, 46])}
        >
          {labels.witness}
        </span>
        <span
          aria-hidden="true"
          className="absolute grid place-items-center border border-dashed border-green/50 text-xs leading-none sm:text-sm"
          style={place([264, 369, 112, 46])}
        >
          {labels.dock}
        </span>

        <div role="tablist" aria-label={labels.label} onKeyDown={onKeyDown}>
          {seats.map((seat) => {
            const selected = seat === active
            return (
              <button
                key={seat}
                ref={(node) => {
                  tabs.current[seat] = node
                }}
                type="button"
                role="tab"
                id={`${id}-${seat}-tab`}
                aria-controls={`${id}-${seat}-panel`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(seat)}
                style={place(plan[seat].box)}
                className={`absolute cursor-pointer border-2 border-green px-1 text-[0.95rem] leading-tight font-semibold transition-colors sm:text-lg ${
                  selected ? 'bg-green text-paper' : 'bg-paper text-green hover:bg-rule'
                }`}
              >
                {labels[seat]}
              </button>
            )
          })}
        </div>
      </div>

      {/* The panels share one grid cell, so the page does not jump when the text changes. */}
      <div className="mt-6 grid">
        {seats.map((seat) => (
          <div
            key={seat}
            role="tabpanel"
            id={`${id}-${seat}-panel`}
            aria-labelledby={`${id}-${seat}-tab`}
            tabIndex={seat === active ? 0 : -1}
            className={`col-start-1 row-start-1 ${seat === active ? '' : 'invisible'}`}
          >
            <h2 className="text-2xl text-green sm:text-3xl">{content[seat].title}</h2>
            <p className="mt-2 max-w-[38rem]">{content[seat].body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
