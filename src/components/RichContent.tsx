import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText,
} from '@payloadcms/richtext-lexical/react'

import type { Locale } from '@/lib/i18n'

const sections: Record<string, string> = { cases: 'cases', posts: 'journal', 'practice-areas': 'practice' }

/** Text written in the admin editor. Links to other documents open their public page. */
export function RichContent({ data, locale }: { data: unknown; locale: Locale }) {
  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    ...LinkJSXConverter({
      internalDocToHref: ({ linkNode }) => {
        const target = linkNode.fields.doc
        const section = target && sections[target.relationTo]
        const slug = target && typeof target.value === 'object' ? target.value.slug : null
        return section && slug ? `/${locale}/${section}/${slug}` : `/${locale}`
      },
    }),
  })
  return <RichText data={data as SerializedEditorState} converters={converters} className="prose max-w-[42rem]" />
}
