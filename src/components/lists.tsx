import { formatDate, getDictionary, type Locale } from '@/lib/i18n'
import type { Course, PressItem } from '@/payload-types'

export function PressList({ items, locale }: { items: PressItem[]; locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="reveal border-t border-rule py-4">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="link -my-2 inline-block py-2 text-lg">
            {item.title}
            <span className="sr-only"> {t.newTab}</span>
          </a>
          <p className="mt-1 text-sm">
            {item.outlet}, <time dateTime={item.date.slice(0, 10)}>{formatDate(item.date, locale)}</time>
          </p>
        </li>
      ))}
    </ul>
  )
}

export function CourseList({ items, locale, level = 'h3' }: { items: Course[]; locale: Locale; level?: 'h2' | 'h3' }) {
  const t = getDictionary(locale)
  const Heading = level
  return (
    <ul>
      {items.map((course) => (
        <li key={course.id} className="reveal border-t border-rule py-4">
          <Heading className="text-xl">{course.title}</Heading>
          <p className="mt-1 text-sm">{course.provider}</p>
          {course.summary && <p className="mt-2 max-w-[42rem]">{course.summary}</p>}
          {course.url && (
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center"
            >
              {t.courseLink}
              <span className="sr-only">
                : {course.title} {t.newTab}
              </span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
