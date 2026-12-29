import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { IdentityJsonLd } from '@/components/IdentityJsonLd'
import { PageHeader } from '@/components/PageHeader'
import { RichContent } from '@/components/RichContent'
import { Timeline } from '@/components/Timeline'
import { getProfile, getTeam } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  return pageMetadata({ locale, path: '/profile', title: t.nav.profile, description: t.profile.intro })
}

export default async function ProfilePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const [profile, team] = await Promise.all([getProfile(locale), getTeam(locale)])
  if (!profile?.name) notFound()
  const portrait = profile.portrait && typeof profile.portrait === 'object' ? profile.portrait : null
  const cv = profile.cv && typeof profile.cv === 'object' ? profile.cv.url : null
  const heading = 'text-2xl text-green md:text-3xl'

  return (
    <>
      <IdentityJsonLd locale={locale} />
      <PageHeader locale={locale} title={t.nav.profile} intro={t.profile.intro} path="/profile" />

      <div className="wrap grid gap-12 pb-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
        <div className="self-start text-lg lg:sticky lg:top-8">
          {portrait?.url && (
            <Image
              src={portrait.sizes?.medium?.url || portrait.url}
              alt={portrait.alt}
              width={480}
              height={600}
              priority
              className="mb-8 aspect-[4/5] w-full max-w-sm object-cover"
            />
          )}
          {profile.biography && <RichContent data={profile.biography} locale={locale} />}
          {cv && (
            <a href={cv} className="button button-line mt-8">
              {t.profile.cv}
            </a>
          )}
        </div>

        <div className="grid content-start gap-10 border-rule lg:border-l lg:pl-10">
          {(profile.career ?? []).length > 0 && (
            <section>
              <h2 className={heading}>{t.profile.career}</h2>
              <ol className="mt-3">
                {profile.career?.map((row) => (
                  <li key={row.id} className="border-b border-rule py-3">
                    <p className="font-semibold">{row.position}</p>
                    {row.period && <p className="text-sm">{row.period}</p>}
                    {row.description && <p>{row.description}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {(profile.education ?? []).length > 0 && (
            <section>
              <h2 className={heading}>{t.profile.education}</h2>
              <ul className="mt-3">
                {profile.education?.map((row) => (
                  <li key={row.id} className="border-b border-rule py-3">
                    <p className="font-semibold">{row.degree}</p>
                    <p>{[row.institution, row.year].filter(Boolean).join(', ')}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {profile.teaching && (
            <section>
              <h2 className={heading}>{t.profile.teaching}</h2>
              <p className="mt-3">{profile.teaching}</p>
            </section>
          )}
        </div>
      </div>

      {(profile.milestones ?? []).length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="text-3xl text-green md:text-4xl">{t.profile.milestones}</h2>
            <Timeline
              items={(profile.milestones ?? []).map((row) => ({ id: row.id, when: row.period, what: row.event }))}
            />
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="border-t border-rule">
          <div className="wrap py-14 md:py-20">
            <h2 className="text-3xl text-green md:text-4xl">{t.profile.team}</h2>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
              {team.map((member) => (
                <li key={member.id} className="border-t border-rule py-5">
                  {member.photo && typeof member.photo === 'object' && member.photo.url && (
                    <Image
                      src={member.photo.sizes?.thumb?.url || member.photo.url}
                      alt={member.photo.alt}
                      width={160}
                      height={200}
                      className="mb-4 aspect-[4/5] w-32 object-cover"
                    />
                  )}
                  <p className="font-display text-xl">{member.name}</p>
                  {member.designation && <p>{member.designation}</p>}
                  {member.bio && <p className="mt-2">{member.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
