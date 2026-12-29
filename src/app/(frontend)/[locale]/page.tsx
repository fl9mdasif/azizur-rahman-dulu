import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CauseList } from '@/components/CauseList'
import { ContactAside } from '@/components/ContactAside'
import { Courtroom } from '@/components/Courtroom'
import { IdentityJsonLd } from '@/components/IdentityJsonLd'
import { CourseList, PressList } from '@/components/lists'
import { Timeline } from '@/components/Timeline'
import { getHome, getProfile, getSettings } from '@/lib/content'
import { formatNumber, getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { displayPhone, telHref } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return isLocale(locale) ? pageMetadata({ locale, path: '' }) : {}
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const [{ home, areas, cases, press, courses, publications }, profile, settings] = await Promise.all([
    getHome(locale),
    getProfile(locale),
    getSettings(locale),
  ])
  const portrait = profile?.portrait && typeof profile.portrait === 'object' ? profile.portrait : null
  const milestones = profile?.milestones ?? []

  const more = (path: string, text: string, about?: string) => (
    <Link href={`/${locale}${path}`} className="link mt-6 inline-flex min-h-11 items-center font-semibold">
      {text}
      {about && <span className="sr-only">: {about}</span>}
    </Link>
  )

  return (
    <>
      <IdentityJsonLd locale={locale} />
      <section className="wrap grid gap-12 py-10 md:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.75rem,11vw,5.25rem)] leading-[1.12] text-green">{profile?.name}</h1>
          <p className="mt-4 text-lg font-semibold">{profile?.designation}</p>
          <p className="mt-6 max-w-[32rem] font-display text-[1.4rem] leading-relaxed md:text-[1.6rem]">
            {home.statement}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/contact`} className="button button-solid">
              {t.book}
            </Link>
            {settings.phone && (
              <a href={telHref(settings.phone)} className="button button-line">
                {displayPhone(settings.phone)}
              </a>
            )}
          </div>
          {portrait?.url && (
            <Image
              src={portrait.sizes?.medium?.url || portrait.url}
              alt={portrait.alt}
              width={360}
              height={450}
              priority
              className="mt-10 aspect-[4/5] w-56 object-cover md:w-72"
            />
          )}
        </div>
        <Courtroom
          labels={t.courtroom}
          content={{ bench: home.bench, prosecution: home.prosecution, defence: home.defence }}
        />
      </section>

      {cases.length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap py-14 md:py-20">
            <h2 className="text-3xl text-green md:text-4xl">{t.casesTitle}</h2>
            <p className="mt-3 mb-8 max-w-[42rem]">{t.casesNote}</p>
            <CauseList cases={cases} locale={locale} t={t} />
            {more('/cases', t.seeAll, t.nav.cases)}
          </div>
        </section>
      )}

      {areas.length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="text-3xl text-green md:text-4xl">{t.practiceTitle}</h2>
            <ul>
              {areas.map((area) => (
                <li key={area.id} className="reveal border-b border-rule">
                  <Link
                    href={`/${locale}/practice/${area.slug}`}
                    className="area-link py-5 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
                  >
                    <h3 className="text-xl text-green md:text-2xl">{area.title}</h3>
                    <p className="mt-1 md:mt-0">{area.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {milestones.length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <h2 className="text-3xl text-green md:text-4xl">{t.profile.milestones}</h2>
              <p className="mt-3 max-w-[26rem]">{t.profile.intro}</p>
              {more('/profile', t.profile.more)}
            </div>
            <Timeline items={milestones.map((row) => ({ id: row.id, when: row.period, what: row.event }))} />
          </div>
        </section>
      )}

      {press.length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="text-3xl text-green md:text-4xl">{t.pressTitle}</h2>
            <div>
              <PressList items={press} locale={locale} />
              {more('/media', t.seeAll, t.nav.media)}
            </div>
          </div>
        </section>
      )}

      {(courses.length > 0 || publications.length > 0) && (
        <div className="border-t border-rule">
          <div className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
            {courses.length > 0 && (
              <section>
                <h2 className="mb-6 text-3xl text-green">{t.trainingTitle}</h2>
                <CourseList items={courses} locale={locale} />
              </section>
            )}
            {publications.length > 0 && (
              <section>
                <h2 className="mb-6 text-3xl text-green">{t.nav.publications}</h2>
                <ul>
                  {publications.map((item) => (
                    <li key={item.id} className="reveal border-t border-rule py-4">
                      <h3 className="text-xl">{item.title}</h3>
                      <p className="mt-1 text-sm">
                        {[t.publicationKinds[item.kind], item.publisher, item.year && formatNumber(item.year, locale)]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    </li>
                  ))}
                </ul>
                {more('/publications', t.seeAll, t.nav.publications)}
              </section>
            )}
          </div>
        </div>
      )}

      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
