import type { SeedDoc } from './index'

/** Turns plain text into editor content. Lines that start with "## " become headings. */
const rich = (...lines: string[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: lines.map((line) => {
      const heading = line.startsWith('## ')
      return {
        type: heading ? 'heading' : 'paragraph',
        ...(heading ? { tag: 'h2' } : { textFormat: 0 }),
        version: 1,
        direction: 'ltr',
        format: '',
        indent: 0,
        children: [
          { type: 'text', version: 1, text: heading ? line.slice(3) : line, detail: 0, format: 0, mode: 'normal', style: '' },
        ],
      }
    }),
  },
})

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
    biography: rich(
      'আজিজুর রহমান দুলু বাংলাদেশ সুপ্রিম কোর্টের একজন অ্যাডভোকেট। ঢাকা বিশ্ববিদ্যালয় থেকে আইনে স্নাতক (সম্মান) ও স্নাতকোত্তর করার পর তিনি সহকারী জজ হিসেবে বিচার বিভাগে যোগ দেন।',
      'গাইবান্ধায় তিনি বিচারিক ম্যাজিস্ট্রেট ও জ্যেষ্ঠ বিচারিক ম্যাজিস্ট্রেট ছিলেন। পরে আইনজীবী হিসেবে কাজ করতে বিচার বিভাগের চাকরি ছেড়ে দেন।',
      'এখন তিনি মূলত ফৌজদারি মামলা, আপিল, রিট ও ট্রাইব্যুনালের মামলায় কাজ করেন। কখনো রাষ্ট্রের পক্ষে, কখনো আসামি বা আবেদনকারীর পক্ষে আদালতে দাঁড়ান।',
      'মামলার পাশাপাশি ডেনিং ল ইনস্টিটিউটে আইনজীবীদের পড়ান। ফৌজদারি আইন নিয়ে তাঁর লেখা বই ২০১৪ সালে প্রকাশিত হয়।',
    ),
    milestones: [
      { period: '২০১০', event: 'গাইবান্ধার জ্যেষ্ঠ বিচারিক ম্যাজিস্ট্রেট হিসেবে পুলিশ হেফাজতে মৃত্যুর এক মামলায় গ্রেপ্তারি পরোয়ানা জারি করেন।' },
      { period: '২০১১', event: 'গাইবান্ধায় পৌর নির্বাচনের আচরণবিধি দেখার সংক্ষিপ্ত বিচার আদালত পরিচালনা করেন।' },
      { period: '২০১৪', event: 'ফৌজদারি আইন নিয়ে তাঁর বই প্রকাশ করে ওসডার পাবলিকেশন্স।' },
      { period: '২০২৫', event: 'হাইকোর্ট বিভাগে আবরার ফাহাদ হত্যা মামলার ডেথ রেফারেন্স ও আপিলে আসামিপক্ষে শুনানি করেন।' },
      { period: '২০২৫', event: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-১-এ জেআইসি গুম মামলায় তিন আসামির পক্ষে দাঁড়ান।' },
      { period: '২০২৬', event: 'পল্লবীর শিশু হত্যা মামলায় বিশেষ পাবলিক প্রসিকিউটর নিযুক্ত হন।' },
      { period: '২০২৬', event: 'আবু সাঈদ হত্যা মামলায় দণ্ডিত চারজনের পক্ষে আপিল বিভাগে আপিল করেন।' },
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
    biography: rich(
      'Azizur Rahman Dulu is an Advocate of the Supreme Court of Bangladesh. After completing his LL.B (Honours) and LL.M at the University of Dhaka, he joined the judiciary as an Assistant Judge.',
      'In Gaibandha he served as Judicial Magistrate and Senior Judicial Magistrate. He later left the judiciary to work as a lawyer.',
      'His work today is mainly criminal trials, appeals, writ petitions and tribunal matters. He has appeared for the State, for the accused and for petitioners.',
      'He also teaches lawyers at Denning Law Institute. His book on criminal law was published in 2014.',
    ),
    milestones: [
      { period: '2010', event: 'As Senior Judicial Magistrate in Gaibandha, issued arrest warrants in a case over a death in police custody.' },
      { period: '2011', event: 'Led the electoral summary court in Gaibandha during the municipal elections.' },
      { period: '2014', event: 'His book on criminal law was published by Osder Publications.' },
      { period: '2025', event: 'Argued for the defence before the High Court Division in the death reference and appeals of the Abrar Fahad murder case.' },
      { period: '2025', event: 'Appeared for three of the accused in the JIC enforced disappearance case at International Crimes Tribunal-1.' },
      { period: '2026', event: 'Appointed Special Public Prosecutor in the Pallabi child murder case.' },
      { period: '2026', event: 'Filed appeals in the Appellate Division for four convicts in the Abu Sayed murder case.' },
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
    bn: { title: 'ফৌজদারি বিচার', summary: 'অভিযোগ গঠন, সাক্ষীর জবানবন্দি ও জেরা এবং যুক্তিতর্ক।',
      scope: [
        { text: 'অভিযোগ গঠনের শুনানি ও অব্যাহতির আবেদন' },
        { text: 'সাক্ষীর জবানবন্দি ও জেরা' },
        { text: 'ফৌজদারি কার্যবিধির ৩৪২ ধারায় আসামির বক্তব্য' },
        { text: 'আসামিপক্ষের সাক্ষ্য ও যুক্তিতর্ক' },
      ],
    },
    en: { title: 'Criminal trials', summary: 'Framing of charges, examination and cross-examination of witnesses, and closing arguments.',
      scope: [
        { text: 'Hearings on framing of charge and discharge petitions' },
        { text: 'Examination and cross-examination of witnesses' },
        { text: 'Statements of the accused under section 342 of the Code of Criminal Procedure' },
        { text: 'Defence evidence and closing arguments' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'criminal-appeals', order: 20 },
    bn: { title: 'ফৌজদারি আপিল', summary: 'বিচারিক আদালতের রায়ের বিরুদ্ধে উচ্চ আদালতে আপিল ও ডেথ রেফারেন্সের শুনানি।',
      scope: [
        { text: 'হাইকোর্ট বিভাগে আপিল ও ডেথ রেফারেন্সের শুনানি' },
        { text: 'জামিন ও ফৌজদারি রিভিশন আবেদন' },
        { text: 'আপিল বিভাগে আপিল ও লিভ টু আপিল' },
      ],
    },
    en: { title: 'Criminal appeals', summary: 'Appeals against trial court judgments and hearings of death references in the higher courts.',
      scope: [
        { text: 'Appeals and death references in the High Court Division' },
        { text: 'Bail and criminal revision applications' },
        { text: 'Appeals and petitions for leave to appeal in the Appellate Division' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'writ-petitions', order: 30 },
    bn: { title: 'রিট আবেদন', summary: 'সরকারি কর্তৃপক্ষের সিদ্ধান্ত চ্যালেঞ্জ করে সংবিধানের ১০২ অনুচ্ছেদে হাইকোর্ট বিভাগে আবেদন।',
      scope: [
        { text: 'সরকারি কর্তৃপক্ষের আদেশ বা সিদ্ধান্ত চ্যালেঞ্জ' },
        { text: 'মৌলিক অধিকার বলবৎ করার আবেদন' },
        { text: 'রুলের শুনানি ও অন্তর্বর্তী আদেশ' },
      ],
    },
    en: { title: 'Writ petitions', summary: 'Applications to the High Court Division under Article 102 of the Constitution, challenging decisions of public authorities.',
      scope: [
        { text: 'Challenges to orders and decisions of public authorities' },
        { text: 'Applications to enforce fundamental rights' },
        { text: 'Rule hearings and interim orders' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'tribunal-matters', order: 40 },
    bn: { title: 'ট্রাইব্যুনালের মামলা', summary: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনালসহ বিশেষ ট্রাইব্যুনালের মামলা।',
      scope: [
        { text: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনালের মামলা' },
        { text: 'বিশেষ আইনে গঠিত ট্রাইব্যুনালের বিচার' },
        { text: 'ট্রাইব্যুনালের রায়ের বিরুদ্ধে আপিল' },
      ],
    },
    en: { title: 'Tribunal matters', summary: 'Cases before special tribunals, including the International Crimes Tribunal.',
      scope: [
        { text: 'Cases before the International Crimes Tribunal' },
        { text: 'Trials before tribunals set up under special laws' },
        { text: 'Appeals against tribunal judgments' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'digital-evidence', order: 50 },
    bn: { title: 'ডিজিটাল সাক্ষ্য', summary: 'আদালতে ডিজিটাল সাক্ষ্য উপস্থাপন। এ বিষয়ে তিনি আইনজীবীদের পড়ানও।',
      scope: [
        { text: 'ফোন, ভিডিও ও অনলাইন তথ্য সাক্ষ্য হিসেবে উপস্থাপন' },
        { text: 'ডিজিটাল সাক্ষ্যের গ্রহণযোগ্যতা নিয়ে আপত্তি' },
        { text: 'বিশেষজ্ঞ সাক্ষীর জেরা' },
      ],
    },
    en: { title: 'Digital evidence', summary: 'Presenting digital evidence in court, a subject he also teaches to lawyers.',
      scope: [
        { text: 'Presenting phone, video and online records as evidence' },
        { text: 'Objections to the admissibility of digital evidence' },
        { text: 'Cross-examination of expert witnesses' },
      ],
    },
  },
]

export const cases: SeedDoc[] = [
  {
    key: 'slug',
    shared: { slug: 'pallabi-case-2026', order: 10, featured: true, role: 'prosecution', kind: 'notable', practiceAreas: ['criminal-trials', 'tribunal-matters'], date: '2026-06-07T06:00:00.000Z' },
    bn: {
      title: 'পল্লবী শিশু ধর্ষণ ও হত্যা মামলা',
      court: 'শিশু সহিংসতা দমন ট্রাইব্যুনাল, ঢাকা মহানগর',
      roleDetail: 'বিশেষ পাবলিক প্রসিকিউটর',
      stage: 'ট্রাইব্যুনালের রায় হয়েছে',
      summary: 'রাষ্ট্রপক্ষে মামলা পরিচালনা করেন। ঘটনার ১৯ দিন পর রায় হয়।',
      timeline: [
        { date: '2026-05-23T06:00:00.000Z', event: 'বিশেষ পাবলিক প্রসিকিউটর হিসেবে তাঁর নিয়োগ' },
        { date: '2026-06-01T06:00:00.000Z', event: 'ট্রাইব্যুনালে অভিযোগ গঠন' },
        { date: '2026-06-07T06:00:00.000Z', event: 'ট্রাইব্যুনালের রায়' },
      ],
    },
    en: {
      title: 'Pallabi child rape and murder case',
      court: 'Children Violence Suppression Tribunal, Dhaka Metropolitan',
      roleDetail: 'Special Public Prosecutor',
      stage: 'Tribunal verdict given',
      summary: 'He conducted the case for the State. The verdict came 19 days after the incident.',
      timeline: [
        { date: '2026-05-23T06:00:00.000Z', event: 'His appointment as Special Public Prosecutor' },
        { date: '2026-06-01T06:00:00.000Z', event: 'Charges framed by the tribunal' },
        { date: '2026-06-07T06:00:00.000Z', event: 'Tribunal verdict' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'abrar-fahad-case', order: 20, featured: true, role: 'defence', kind: 'notable', practiceAreas: ['criminal-appeals'] },
    bn: {
      title: 'আবরার ফাহাদ হত্যা মামলা',
      court: 'হাইকোর্ট বিভাগ ও আপিল বিভাগ',
      roleDetail: 'দণ্ডিত দুই আপিলকারীর আইনজীবী',
      stage: 'হাইকোর্ট বিভাগে মৃত্যুদণ্ড বহাল, আপিল বিভাগে বিচারাধীন',
      summary: 'হাইকোর্ট বিভাগে ডেথ রেফারেন্স ও আপিলের শুনানিতে আসামিপক্ষে ছিলেন। এখন আপিল বিভাগে দণ্ডিত দুজনের পক্ষে মামলা পরিচালনা করছেন।',
      timeline: [
        { date: '2021-12-08T06:00:00.000Z', event: 'বিচারিক আদালতের রায়' },
        { date: '2025-03-16T06:00:00.000Z', event: 'হাইকোর্ট বিভাগের রায়, দণ্ড বহাল' },
        { date: '2026-10-06T06:00:00.000Z', event: 'আপিল বিভাগে শুনানির অপেক্ষায় থাকার খবর' },
      ],
    },
    en: {
      title: 'Abrar Fahad murder case',
      court: 'High Court Division and Appellate Division',
      roleDetail: 'Counsel for two convicted appellants',
      stage: 'Death sentences upheld by the High Court Division; appeals pending in the Appellate Division',
      summary: 'He appeared for the defence at the death reference and appeal hearings in the High Court Division, and now acts for two of the convicts in the Appellate Division.',
      timeline: [
        { date: '2021-12-08T06:00:00.000Z', event: 'Trial court verdict' },
        { date: '2025-03-16T06:00:00.000Z', event: 'High Court Division judgment upholding the sentences' },
        { date: '2026-10-06T06:00:00.000Z', event: 'Reported as awaiting hearing in the Appellate Division' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'jic-enforced-disappearance-case', order: 30, featured: true, role: 'defence', kind: 'notable', practiceAreas: ['tribunal-matters'] },
    bn: {
      title: 'জেআইসি গুম মামলা',
      court: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-১',
      roleDetail: 'তিন আসামির আইনজীবী',
      stage: '১৩ আসামির বিরুদ্ধে অভিযোগ গঠন হয়েছে',
      summary: 'ট্রাইব্যুনালে তিন আসামির পক্ষে অব্যাহতির আবেদন করেন। মামলাটি বিচারাধীন।',
      timeline: [
        { date: '2025-12-09T06:00:00.000Z', event: 'তিন আসামির অব্যাহতি চেয়ে শুনানি' },
        { date: '2025-12-18T06:00:00.000Z', event: '১৩ আসামির বিরুদ্ধে অভিযোগ গঠন' },
      ],
    },
    en: {
      title: 'JIC enforced disappearance case',
      court: 'International Crimes Tribunal-1',
      roleDetail: 'Counsel for three of the accused',
      stage: 'Charges framed against 13 accused',
      summary: 'He applied to the tribunal for the discharge of three of the accused. The case is pending.',
      timeline: [
        { date: '2025-12-09T06:00:00.000Z', event: 'Hearing on the discharge of three accused' },
        { date: '2025-12-18T06:00:00.000Z', event: 'Charges framed against 13 accused' },
      ],
    },
  },
  {
    key: 'slug',
    shared: { slug: 'abu-sayed-case', date: '2026-07-16T06:00:00.000Z', order: 40, featured: true, role: 'defence', kind: 'notable', practiceAreas: ['tribunal-matters', 'criminal-appeals'] },
    bn: {
      title: 'আবু সাঈদ হত্যা মামলা',
      court: 'আপিল বিভাগ, এর আগে আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-২',
      roleDetail: 'আপিলকারী চারজনের আইনজীবী',
      stage: 'আপিল দায়ের হয়েছে, শুনানির তারিখ ঠিক হয়নি',
      summary: 'দণ্ডিত চারজনের পক্ষে আপিল বিভাগে দুটি আপিল করেছেন। আপিল বিচারাধীন।',
      timeline: [
        { date: '2026-04-09T06:00:00.000Z', event: 'আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল-২-এর রায়' },
        { date: '2026-07-16T06:00:00.000Z', event: 'আপিল বিভাগে চারজনের আপিল দায়ের' },
      ],
    },
    en: {
      title: 'Abu Sayed murder case',
      court: 'Appellate Division, earlier International Crimes Tribunal-2',
      roleDetail: 'Counsel for four appellants',
      stage: 'Appeals filed, hearing date not yet fixed',
      summary: 'He filed two appeals in the Appellate Division on behalf of four convicts. The appeals are pending.',
      timeline: [
        { date: '2026-04-09T06:00:00.000Z', event: 'Judgment of International Crimes Tribunal-2' },
        { date: '2026-07-16T06:00:00.000Z', event: 'Four appeals filed in the Appellate Division' },
      ],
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

pressItems.push(
  {
    key: 'url',
    shared: { url: 'https://www.tbsnews.net/bangladesh/court/four-convicts-appeal-acquittal-abu-sayed-killing-case-1490011', date: '2026-07-16T06:00:00.000Z' },
    bn: { title: 'আবু সাঈদ মামলার আপিলে পাঁচটি আইনি যুক্তি', outlet: 'দ্য বিজনেস স্ট্যান্ডার্ড' },
    en: { title: 'Abu Sayed case appeals raise five legal grounds', outlet: 'The Business Standard' },
  },
  {
    key: 'url',
    shared: { url: 'https://www.thedailystar.net/news/bangladesh/crime-justice/news/azmi-was-held-ac-room-not-aynaghar-defence-lawyer-tells-ict-1-4054496', date: '2025-12-09T06:00:00.000Z' },
    bn: { title: 'জেআইসি মামলায় ট্রাইব্যুনালে আসামিপক্ষের শুনানি', outlet: 'দ্য ডেইলি স্টার' },
    en: { title: 'JIC case: defence submissions before the tribunal', outlet: 'The Daily Star' },
  },
  {
    key: 'url',
    shared: { url: 'https://www.ajkerpatrika.com/national/ajptb02k1klmu', date: '2025-05-04T06:00:00.000Z' },
    bn: { title: 'আবরার ফাহাদ মামলায় হাইকোর্টের পূর্ণাঙ্গ রায়', outlet: 'আজকের পত্রিকা' },
    en: { title: 'Abrar Fahad case: full High Court judgment', outlet: 'Ajker Patrika' },
  },
  {
    key: 'url',
    shared: { url: 'https://www.trtworld.com/article/babbe042d907', date: '2025-03-16T06:00:00.000Z' },
    bn: { title: 'আবরার ফাহাদ মামলায় হাইকোর্ট বিভাগের রায়', outlet: 'টিআরটি ওয়ার্ল্ড' },
    en: { title: 'Abrar Fahad case: High Court Division judgment', outlet: 'TRT World' },
  },
)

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

export const legal = {
  bn: {
    privacy: rich(
      'এই পাতায় বলা আছে, ওয়েবসাইটটি আপনার কোন তথ্য রাখে এবং কী কাজে লাগায়।',
      '## কোন তথ্য রাখা হয়',
      'পরামর্শের ফরম পাঠালে আপনার নাম, মোবাইল নম্বর, বিষয়, সংক্ষিপ্ত বিবরণ এবং আপনি যে তারিখ, সময় ও ইমেইল দেন, তা রাখা হয়। একই জায়গা থেকে বারবার অনুরোধ ঠেকাতে আপনার ইন্টারনেট ঠিকানার একটি সাংকেতিক রূপ রাখা হয়, আসল ঠিকানা নয়।',
      '## কী কাজে লাগে',
      'আপনার অনুরোধের বিষয়ে যোগাযোগ করতে। এই ওয়েবসাইট তথ্য বিক্রি করে না এবং বিজ্ঞাপনের কাজে ব্যবহার করে না।',
      '## কারা দেখতে পারেন',
      'শুধু চেম্বারের অনুমোদিত ব্যক্তিরা লগইন করে অনুরোধগুলো দেখতে পারেন।',
      '## তথ্য মুছতে চাইলে',
      'আপনার পাঠানো তথ্য দেখতে, ঠিক করতে বা মুছতে চাইলে চেম্বারে ফোন বা ইমেইল করুন।',
    ),
    disclaimer: rich(
      'এই ওয়েবসাইটের সব লেখা সাধারণ তথ্যের জন্য। এগুলো আইনি পরামর্শ নয়। আপনার বিষয়ে সিদ্ধান্ত নেওয়ার আগে একজন আইনজীবীর সঙ্গে কথা বলুন।',
      '## আইনজীবী ও মক্কেলের সম্পর্ক',
      'ওয়েবসাইট দেখা, ফোন করা, ইমেইল করা বা ফরম পাঠানোর মাধ্যমে আইনজীবী ও মক্কেলের সম্পর্ক তৈরি হয় না।',
      '## মামলার তথ্য',
      'মামলার তথ্য সংবাদমাধ্যম ও আদালতের প্রকাশিত নথি থেকে নেওয়া। মামলার অবস্থা পরে বদলাতে পারে। আগের কোনো মামলার ফল ভবিষ্যতের কোনো মামলার ফলের নিশ্চয়তা দেয় না।',
      '## অন্য ওয়েবসাইট',
      'এখান থেকে অন্য ওয়েবসাইটে যাওয়ার লিংক আছে। সেসব ওয়েবসাইটের লেখার দায়িত্ব তাদের নিজেদের।',
    ),
  },
  en: {
    privacy: rich(
      'This page explains what information the website keeps about you and how it is used.',
      '## What is kept',
      'When you send the consultation form, the site keeps your name, mobile number, matter type and short outline, along with any date, time and email address you give. To limit repeated requests, it also keeps a coded form of your internet address, not the address itself.',
      '## How it is used',
      'To contact you about your request. This website does not sell your information or use it for advertising.',
      '## Who can see it',
      'Only authorised people at the chamber can read requests, after logging in.',
      '## Removing your information',
      'To see, correct or delete what you sent, call or email the chamber.',
    ),
    disclaimer: rich(
      'Everything on this website is general information. It is not legal advice. Speak to a lawyer before you make a decision about your own matter.',
      '## Lawyer and client relationship',
      'Visiting this website, calling, emailing or sending the form does not create a lawyer and client relationship.',
      '## Case information',
      'Case details come from news reports and published court records. The status of a case may change later. The result of one case does not guarantee the result of another.',
      '## Other websites',
      'This site links to other websites. Those websites are responsible for their own content.',
    ),
  },
}

/** Drafts. He has to approve every answer before it is published. */
export const faqs: SeedDoc[] = [
  {
    key: 'order',
    status: 'draft',
    shared: { order: 10 },
    bn: { question: 'পরামর্শের জন্য কীভাবে সময় নেব?', answer: 'যোগাযোগ পাতার ফরম পাঠান, অথবা চেম্বারের নম্বরে ফোন করুন। চেম্বার আপনার সঙ্গে কথা বলে সময় ঠিক করবে।' },
    en: { question: 'How do I book a consultation?', answer: 'Send the form on the contact page or call the chamber. The chamber will agree a time with you.' },
  },
  {
    key: 'order',
    status: 'draft',
    shared: { order: 20 },
    bn: { question: 'ফরমে কি মামলার কাগজপত্র পাঠাতে পারি?', answer: 'না। ফরমে শুধু বিষয়টি সংক্ষেপে লিখুন। গোপন কাগজপত্র বা মামলার পুরো বিবরণ সাক্ষাতের সময় দেখান।' },
    en: { question: 'Can I send case documents through the form?', answer: 'No. Give only a short outline. Show confidential papers and full details when you meet.' },
  },
  {
    key: 'order',
    status: 'draft',
    shared: { order: 30 },
    bn: { question: 'প্রথম সাক্ষাতে কী কী সঙ্গে আনব?', answer: 'মামলা থাকলে মামলার নম্বর, এজাহার, আদেশের কপি এবং পরবর্তী তারিখের তথ্য আনুন।' },
    en: { question: 'What should I bring to the first meeting?', answer: 'If there is a case, bring the case number, the first information report, copies of orders and the next date.' },
  },
  {
    key: 'order',
    status: 'draft',
    shared: { order: 40 },
    bn: { question: 'ঢাকার বাইরের মামলায় কি তিনি যান?', answer: '(দুলু ভাইয়ের উত্তর দরকার)' },
    en: { question: 'Does he take cases outside Dhaka?', answer: '(Answer needed from him)' },
  },
  {
    key: 'order',
    status: 'draft',
    shared: { order: 50 },
    bn: { question: 'ফরম পাঠালেই কি তিনি আমার আইনজীবী হয়ে যান?', answer: 'না। দুই পক্ষ সম্মত হয়ে দায়িত্ব নেওয়ার পরেই আইনজীবী ও মক্কেলের সম্পর্ক তৈরি হয়।' },
    en: { question: 'Does sending the form make him my lawyer?', answer: 'No. That relationship begins only after both sides agree and he takes on the matter.' },
  },
]

/** Journal sections, taken from the headings of his earlier website. */
export const categories: SeedDoc[] = [
  { key: 'slug', shared: { slug: 'legal-issues' }, bn: { title: 'আইনি প্রশ্ন' }, en: { title: 'Legal issues' } },
  { key: 'slug', shared: { slug: 'court-authority' }, bn: { title: 'আদালতের নজির' }, en: { title: 'Court authority' } },
  { key: 'slug', shared: { slug: 'judicial-reasoning' }, bn: { title: 'বিচারিক যুক্তি' }, en: { title: 'Judicial reasoning' } },
]
