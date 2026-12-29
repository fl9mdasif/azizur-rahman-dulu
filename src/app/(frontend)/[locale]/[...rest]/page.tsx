import { notFound } from 'next/navigation'

/** Any address without a page of its own shows the site's own 404 page. */
export default function MissingPage() {
  notFound()
}
