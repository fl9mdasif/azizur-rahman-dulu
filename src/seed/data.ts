import type { SeedDoc } from './index'

export const settings = {
  bn: {
    phone: '01716832308',
    email: 'azizurrahmandulu@gmail.com',
    address: 'নিউ ভিশন টুইন টেরেস, ইউনিট ৩বি\n৬৮ পাইওনিয়ার রোড, সেগুনবাগিচা\nঢাকা-১০০০',
    allowIndexing: false,
    seo: {
      title: 'আজিজুর রহমান দুলু | অ্যাডভোকেট, বাংলাদেশ সুপ্রিম কোর্ট',
      description:
        'সাবেক সহকারী জজ ও বাংলাদেশ সুপ্রিম কোর্টের অ্যাডভোকেট আজিজুর রহমান দুলুর পরিচিতি, মামলার তথ্য ও চেম্বারের ঠিকানা।',
    },
  },
  en: {
    address: 'New Vision Twin Terrace, Unit 3B\n68 Pioneer Road, Shegun Bagicha\nDhaka-1000',
    seo: {
      title: 'Azizur Rahman Dulu | Advocate, Supreme Court of Bangladesh',
      description:
        'Azizur Rahman Dulu is a former Assistant Judge and an Advocate of the Supreme Court of Bangladesh. Profile, cases and chamber contact details.',
    },
  },
}

export const profile = {
  bn: {
    name: 'আজিজুর রহমান দুলু',
    designation: 'অ্যাডভোকেট, বাংলাদেশ সুপ্রিম কোর্ট',
    education: [
      { degree: 'এলএল.বি (সম্মান)', institution: 'ঢাকা বিশ্ববিদ্যালয়' },
      { degree: 'এলএল.এম', institution: 'ঢাকা বিশ্ববিদ্যালয়' },
    ],
    career: [
      { position: 'সহকারী জজ', description: 'বিচার বিভাগে যোগ দেন।' },
      { position: 'বিচারিক ম্যাজিস্ট্রেট, গাইবান্ধা', description: 'পরে জ্যেষ্ঠ বিচারিক ম্যাজিস্ট্রেট। আইন পেশার জন্য বিচার বিভাগের চাকরি ছাড়েন।' },
      { position: 'অ্যাডভোকেট, বাংলাদেশ সুপ্রিম কোর্ট' },
    ],
    teaching: 'ডেনিং ল ইনস্টিটিউটে আইনজীবীদের ফৌজদারি বিচার পরিচালনা ও ডিজিটাল সাক্ষ্য উপস্থাপন বিষয়ে পড়ান।',
    _status: 'published',
  },
  en: {
    name: 'Azizur Rahman Dulu',
    designation: 'Advocate, Supreme Court of Bangladesh',
    education: [
      { degree: 'LL.B (Honours)', institution: 'University of Dhaka' },
      { degree: 'LL.M', institution: 'University of Dhaka' },
    ],
    career: [
      { position: 'Assistant Judge', description: 'Joined the judiciary.' },
      { position: 'Judicial Magistrate, Gaibandha', description: 'Later Senior Judicial Magistrate. Left the judiciary to practise law.' },
      { position: 'Advocate, Supreme Court of Bangladesh' },
    ],
    teaching: 'Teaches criminal trial advocacy and the presentation of digital evidence at Denning Law Institute.',
    _status: 'published',
  },
}

export const home = {
  bn: {
    statement: 'বিচারকের আসনে বসেছেন, রাষ্ট্রের পক্ষে মামলা লড়েছেন, আসামির পক্ষেও দাঁড়িয়েছেন।',
    bench: {
      title: 'যখন বিচারক ছিলেন',
      body: 'সহকারী জজ হিসেবে বিচার বিভাগে যোগ দেন। গাইবান্ধায় জ্যেষ্ঠ বিচারিক ম্যাজিস্ট্রেট থাকার সময় ২০১০ সালে পুলিশ হেফাজতে মৃত্যুর এক মামলায় পুলিশ সদস্যদের বিরুদ্ধে গ্রেপ্তারি পরোয়ানা জারি করেন।',
    },
    prosecution: {
      title: 'যখন রাষ্ট্রের পক্ষে',
      body: '২০২৬ সালে পল্লবীর শিশু হত্যা মামলায় বিশেষ পাবলিক প্রসিকিউটর ছিলেন। ঘটনার ১৯ দিন পর, ৭ জুন ট্রাইব্যুনাল রায় দেয়।',
    },
    defence: {
      title: 'যখন আসামির পক্ষে',
      body: 'আবরার ফাহাদ হত্যা মামলায় দণ্ডিত দুই আপিলকারীর আইনজীবী। আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-১-এ জেআইসি গুম মামলায় তিন আসামির পক্ষেও লড়ছেন।',
    },
  },
  en: {
    statement: 'He has sat as a judge, prosecuted for the State and stood up for the accused.',
    bench: {
      title: 'As a judge',
      body: 'He joined the judiciary as an Assistant Judge. In 2010, as Senior Judicial Magistrate in Gaibandha, he issued arrest warrants against police officers in a case over a death in custody.',
    },
    prosecution: {
      title: 'For the State',
      body: 'He was Special Public Prosecutor in the 2026 Pallabi child murder case. The tribunal gave its verdict on 7 June, 19 days after the incident.',
    },
    defence: {
      title: 'For the accused',
      body: 'He acts for two convicted appellants in the Abrar Fahad murder case, and for three of the accused in the JIC enforced disappearance case at International Crimes Tribunal-1.',
    },
  },
}

export const practiceAreas: SeedDoc[] = [
  {
    key: 'slug',
    shared: { slug: 'criminal-trials', order: 10 },
    bn: { title: 'ফৌজদারি বিচার', summary: 'অভিযোগ গঠন, সাক্ষীর জবানবন্দি ও জেরা এবং যুক্তিতর্ক।' },
    en: { title: 'Criminal trials', summary: 'Framing of charges, examination and cross-examination of witnesses, and closing arguments.' },
  },
  {
    key: 'slug',
    shared: { slug: 'criminal-appeals', order: 20 },
    bn: { title: 'ফৌজদারি আপিল', summary: 'বিচারিক আদালতের রায়ের বিরুদ্ধে উচ্চ আদালতে আপিল ও ডেথ রেফারেন্সের শুনানি।' },
    en: { title: 'Criminal appeals', summary: 'Appeals against trial court judgments and hearings of death references in the higher courts.' },
  },
  {
    key: 'slug',
    shared: { slug: 'writ-petitions', order: 30 },
    bn: { title: 'রিট আবেদন', summary: 'সরকারি কর্তৃপক্ষের সিদ্ধান্ত চ্যালেঞ্জ করে সংবিধানের ১০২ অনুচ্ছেদে হাইকোর্ট বিভাগে আবেদন।' },
    en: { title: 'Writ petitions', summary: 'Applications to the High Court Division under Article 102 of the Constitution, challenging decisions of public authorities.' },
  },
  {
    key: 'slug',
    shared: { slug: 'tribunal-matters', order: 40 },
    bn: { title: 'ট্রাইব্যুনালের মামলা', summary: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনালসহ বিশেষ ট্রাইব্যুনালের মামলা।' },
    en: { title: 'Tribunal matters', summary: 'Cases before special tribunals, including the International Crimes Tribunal.' },
  },
  {
    key: 'slug',
    shared: { slug: 'digital-evidence', order: 50 },
    bn: { title: 'ডিজিটাল সাক্ষ্য', summary: 'আদালতে ডিজিটাল সাক্ষ্য উপস্থাপন। এ বিষয়ে তিনি আইনজীবীদের পড়ানও।' },
    en: { title: 'Digital evidence', summary: 'Presenting digital evidence in court, a subject he also teaches to lawyers.' },
  },
]

export const cases: SeedDoc[] = [
  {
    key: 'slug',
    shared: { slug: 'pallabi-case-2026', order: 10, featured: true, role: 'prosecution', kind: 'notable', date: '2026-06-07T06:00:00.000Z' },
    bn: {
      title: 'পল্লবী শিশু ধর্ষণ ও হত্যা মামলা',
      court: 'শিশু সহিংসতা দমন ট্রাইব্যুনাল, ঢাকা মহানগর',
      roleDetail: 'বিশেষ পাবলিক প্রসিকিউটর',
      stage: 'ট্রাইব্যুনালের রায় হয়েছে',
      summary: 'রাষ্ট্রপক্ষে মামলা পরিচালনা করেন। ঘটনার ১৯ দিন পর রায় হয়।',
    },
    en: {
      title: 'Pallabi child rape and murder case',
      court: 'Children Violence Suppression Tribunal, Dhaka Metropolitan',
      roleDetail: 'Special Public Prosecutor',
      stage: 'Tribunal verdict given',
      summary: 'He conducted the case for the State. The verdict came 19 days after the incident.',
    },
  },
  {
    key: 'slug',
    shared: { slug: 'abrar-fahad-case', order: 20, featured: true, role: 'defence', kind: 'notable' },
    bn: {
      title: 'আবরার ফাহাদ হত্যা মামলা',
      court: 'হাইকোর্ট বিভাগ ও আপিল বিভাগ',
      roleDetail: 'দণ্ডিত দুই আপিলকারীর আইনজীবী',
      stage: 'হাইকোর্ট বিভাগে মৃত্যুদণ্ড বহাল, আপিল বিভাগে বিচারাধীন',
    },
    en: {
      title: 'Abrar Fahad murder case',
      court: 'High Court Division and Appellate Division',
      roleDetail: 'Counsel for two convicted appellants',
      stage: 'Death sentences upheld by the High Court Division; appeals pending in the Appellate Division',
    },
  },
  {
    key: 'slug',
    shared: { slug: 'jic-enforced-disappearance-case', order: 30, featured: true, role: 'defence', kind: 'notable' },
    bn: {
      title: 'জেআইসি গুম মামলা',
      court: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-১',
      roleDetail: 'তিন আসামির আইনজীবী',
      stage: '১৩ আসামির বিরুদ্ধে অভিযোগ গঠন হয়েছে',
    },
    en: {
      title: 'JIC enforced disappearance case',
      court: 'International Crimes Tribunal-1',
      roleDetail: 'Counsel for three of the accused',
      stage: 'Charges framed against 13 accused',
    },
  },
  {
    key: 'slug',
    shared: { slug: 'abu-sayed-case', date: '2026-07-16T06:00:00.000Z', order: 40, featured: true, role: 'defence', kind: 'notable' },
    bn: {
      title: 'আবু সাঈদ হত্যা মামলা',
      court: 'আপিল বিভাগ, এর আগে আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-২',
      roleDetail: 'আপিলকারী চারজনের আইনজীবী',
      stage: 'আপিল দায়ের হয়েছে, শুনানির তারিখ ঠিক হয়নি',
    },
    en: {
      title: 'Abu Sayed murder case',
      court: 'Appellate Division, earlier International Crimes Tribunal-2',
      roleDetail: 'Counsel for four appellants',
      stage: 'Appeals filed, hearing date not yet fixed',
    },
  },
]

const names: Record<string, string> = {
  'pallabi-case-2026': 'The Daily Star',
  'abrar-fahad-case': 'Citizens Voice',
  'jic-enforced-disappearance-case': 'Dhaka Tribune',
  'abu-sayed-case': 'The Daily Star',
}
for (const doc of cases) doc.shared.sourceName = names[doc.shared.slug as string]

export const pressItems: SeedDoc[] = [
  {
    key: 'url',
    shared: { url: 'https://citizensvoicebd.com/court-of-law/147307/', date: '2026-10-06T06:00:00.000Z' },
    bn: { title: 'আবরার ফাহাদ হত্যা মামলার আপিল শুনানির অপেক্ষা', outlet: 'সিটিজেনস ভয়েস' },
    en: { title: 'Abrar Fahad murder case: appeals wait for a hearing', outlet: 'Citizens Voice' },
  },
  {
    key: 'url',
    shared: {
      url: 'https://www.thedailystar.net/news/crime-justice/news/four-convicts-appeal-acquittal-abu-sayed-killing-case-4225506',
      date: '2026-07-16T06:00:00.000Z',
    },
    bn: { title: 'আবু সাঈদ হত্যা মামলায় দণ্ডিত চারজনের আপিল', outlet: 'দ্য ডেইলি স্টার' },
    en: { title: 'Abu Sayed murder case: four convicts file appeals', outlet: 'The Daily Star' },
  },
  {
    key: 'url',
    shared: {
      url: 'https://www.dhakatribune.com/bangladesh/court/399016/ict-indicts-hasina-12-others-in-jic-enforced',
      date: '2025-12-18T06:00:00.000Z',
    },
    bn: { title: 'জেআইসি গুম মামলায় ১৩ জনের বিরুদ্ধে অভিযোগ গঠন', outlet: 'ঢাকা ট্রিবিউন' },
    en: { title: 'JIC enforced disappearance case: charges framed against 13 accused', outlet: 'Dhaka Tribune' },
  },
]

const denning = 'https://www.denninglawbd.com/about/instructor/Azizur-Rahman-Dulu'

export const courses: SeedDoc[] = [
  {
    key: 'order',
    shared: { order: 10, url: denning },
    bn: {
      title: 'ফৌজদারি বিচার পরিচালনা বিষয়ে বিশেষ কোর্স',
      provider: 'ডেনিং ল ইনস্টিটিউট',
      summary: 'অভিযোগ গঠনের ত্রুটি, জবানবন্দি ও জেরা, আসামিপক্ষের সাক্ষ্য এবং যুক্তিতর্ক।',
    },
    en: {
      title: 'Special Course on Criminal Trial Advocacy',
      provider: 'Denning Law Institute',
      summary: 'Defects in charges, examination and cross-examination, defence evidence and closing arguments.',
    },
  },
  {
    key: 'order',
    shared: { order: 20, url: denning },
    bn: { title: 'আদালতে ডিজিটাল সাক্ষ্য উপস্থাপনের কৌশল', provider: 'ডেনিং ল ইনস্টিটিউট' },
    en: { title: 'Special Course on Presenting Digital Evidence before Court', provider: 'Denning Law Institute' },
  },
]

export const publications: SeedDoc[] = [
  {
    key: 'year',
    shared: { year: 2014, kind: 'book', url: 'https://openlibrary.org/works/OL23281682W' },
    bn: { title: 'ক্রিমিনাল ল অব বাংলাদেশ', publisher: 'ওসডার পাবলিকেশন্স' },
    en: { title: 'Criminal Law of Bangladesh', publisher: 'Osder Publications' },
  },
]
