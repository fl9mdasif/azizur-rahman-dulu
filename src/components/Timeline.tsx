type Props = { items: { id?: string | null; when: string; dateTime?: string; what: string }[] }

/** Events in order along one ruled line. The line draws itself as the reader scrolls. */
export function Timeline({ items }: Props) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <li key={item.id ?? index} className="reveal timeline-item">
          <time dateTime={item.dateTime} className="font-display text-xl text-green">
            {item.when}
          </time>
          <p className="mt-0.5">{item.what}</p>
        </li>
      ))}
    </ol>
  )
}
