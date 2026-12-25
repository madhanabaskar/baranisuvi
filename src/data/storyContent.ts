export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  /** Place files inside public/photos/ or public/videos/ and set the path here, e.g. "/photos/memory-1.jpg" */
  src: string | null;
  caption: string;
  dateLabel?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  placeholderHint: string;
}

export const AUDIO_TRACKS = {
  intro: {
    src: '/songs/Neelothi.mp3',
    label: 'Our Story Melody',
    startTime: 0,
  },
  letter: {
    src: '/songs/Mudhal Nee Mudivum Nee(KoshalWorld.Com).mp3',
    label: 'A Song For You 🤍',
    startTime: 54,
  },
} as const;

export const STORY_CONTENT = {
  opening: {
    greeting: 'Hey Suvii... 🤍',
    subtitle: 'Unakkaga oru chinna surprise...',
    ctaLabel: 'Open Your Surprise',
    photos: ['/photos/suvii-1.webp', '/photos/suvii-2.webp'],
  },

  hero: {
    eyebrow: 'December 26, 2026',
    title: 'Happyyyyy Birthday Thangooo 🤍',
    subtitle: 'December 26 — Enakku romba special-aana oru person-oda birthday.',
    supporting:
      'Un smile-um, un kovamum, un chinna chinna aasaiyum... ellame enakku special dhaan Suvii.',
    coreQuote:
      '2022-la start aana namma story... innum neraya memories create pannanum. Unna purinjukittu, unakkaga ennaiyum maathikittu, kadaisi varaikkum un kooda irukkanum.',
    /** Converted WebP portrait in public/photos/ */
    portraitSrc: '/photos/suvii-1.webp' as string | null,
    portraitCaption: 'My White Heart 🤍',
    scrollHint: 'Scroll to read our story',
  },

  chapter01: {
    number: 'Chapter 01',
    year: '2022',
    label: 'Where It All Began',
    title: 'Ellame Inga Irundhu Dhaan Start Aachu...',
    paragraphs: [
      '2022... Oru kovil thiruvizha-la dhaan namma first time meet pannom. Nee andha naal green colour dress pottutu irundha. Naan unna first time paathappo, indha ponnu oru naal en life-la ivlo mukkiyama iruppa nu enakku theriyadhu.',
      'Naan 10th padichittu irundhen, nee 9th padichittu irundha. Unna paathu pudichadhum un number vaangi pesuna andha days... namma story-oda first chapter adhu dhaan.',
    ],
    memoryTag: 'Kovil Thiruvizha • Green Dress',
    /** Converted WebP photo in public/photos/ */
    photoSrc: '/photos/memory-2.webp' as string | null,
    photoCaption: '2022 — Namma first chapter',
  },

  chapter02: {
    number: 'Chapter 02',
    label: 'Our First Conversations',
    title: 'First Call... First Problem... First Memory!',
    paragraphs: [
      'Nee dhaan first time call panni pesuna. Aana phone-la naan dhaan en amma kitta maatunadhu! Appuram enna aachu nu unakkum theriyum.',
      'Chinna chinna misunderstandings, amma kitta maatunadhu, bayam, sandai... ellathayum thaandi namma pesittu irundhom.',
      'Ippo yosicha andha days ellame sirippa dhaan irukku.',
    ],
    chatMoments: [
      { sender: 'suvii', text: 'First time call panren...', time: 'First Call' },
      { sender: 'system', text: 'Amma kitta maattuna Barani!', time: 'Oops' },
      { sender: 'barani', text: 'En amma kitta maatitten Suvii!', time: 'Panic + Laugh' },
      { sender: 'suvii', text: 'Ellathayum thaandi pesinomla 🤍', time: 'Still Us' },
    ],
  },

  chapter03: {
    number: 'Chapter 03',
    label: 'Our School Memories',
    title: 'School Days... Namma Rendu Perum!',
    paragraphs: [
      'School-la meet panradhu, class cut adikkiradhu, veliya suthuradhu... appo namakku adhu normal moments-ah irundhirukkalam.',
      'Aana ippo thirumbi paatha, andha chinna chinna memories dhaan romba special.',
      'Chemistry class mudinju keezha namma rendu perum pesittu irundhappa Maths sir paathutaaru. Enna adichittu thittunaanga. Appuram unna paathu "enna idhellam?" nu kekkumbodhu, "Avala edhuvum kekkadhinga sir" nu naan dhaan sonnen.',
      'Unakku edhuvum aagakoodadhu nu appove naan nenachen... andha days ellam marakkave mudiyadhu.',
    ],
    timelineCards: [
      {
        title: 'Class Cut & Veliya Suthuradhu',
        note: 'Appo normal-ah irundha moments, ippo golden memories.',
      },
      {
        title: 'Chemistry Class & Maths Sir',
        note: 'Sir enna adichittu unna ketappo, "avala edhuvum kekkadhinga" nu sonna moment.',
      },
      {
        title: 'School Corridor Smiles',
        note: 'Oru chinna look-laye full day happy aagidum.',
      },
    ],
  },

  chapter04: {
    number: 'Chapter 04',
    label: 'The Hardest Nine Months',
    title: 'Konjam Dhooram... Romba Miss Pannom...',
    paragraphs: [
      'Appuram naan college padikkuradhukkaga Chennai vandhen. Nee Pudukkottai-la irundha.',
      'Distance, misunderstandings, namakkulla vandha sandaigal... ellame serndhu oru naal namma rendu peraiyum pirichiduchu.',
      '9 months... namma pesave illa.',
      'Aana andha silence-kku appuram nee dhaan thirumba en kitta vandhu pesuna.',
      'Andha naatkal easy-ah illa. Aana namma story anga mudiyala.',
    ],
    fromCity: 'Chennai',
    toCity: 'Pudukkottai',
    durationLabel: '9 Months of Silence → You Came Back 🤍',
  },

  chapter05: {
    number: 'Chapter 05',
    label: 'The Memories Only We Understand',
    title: 'Namma Memories... Namma Mattum Dhaan Understand Pannuvom!',
    specialMemoryTitle: 'Mirror Hug & Bus Stand Story 🤍',
    specialMemoryParagraphs: [
      'Mirror munnadi hug panni photo edutha andha naal nyabagam irukka?',
      'Nee kovichittu poitta. Naan bus stand varaikkum pinnaadi vandhu unna samaadhanam panna try pannen. En phone switch off agitu.',
      'Naan bus yerittu vera phone-la call pannen. Nee poitiya nu ketadhum bus-la irundhu irangi vandha.',
      'Appuram rendu perum pesi samaadhanam aagitom.',
      'Andha naalum namma story-la marakka mudiyadha oru memory dhaan.',
    ],
    /**
     * Add real couple photos inside public/photos/ and your personal video inside public/videos/
     * Then replace `src: null` with e.g. `src: '/photos/mirror-hug.jpg'` or `src: '/videos/our-memory.mp4'`.
     */
    galleryItems: [
      {
        id: 'mem-1',
        type: 'image',
        src: '/photos/memory-1.webp',
        caption: 'Un smile-um en kooda irukkura indha moment-um 🤍',
        dateLabel: 'Together',
        aspect: 'portrait',
        placeholderHint: 'public/photos/memory-1.webp',
      },
      {
        id: 'mem-2',
        type: 'image',
        src: '/photos/memory-2.webp',
        caption: 'Namma rendu perum serndhu siricha moment',
        dateLabel: 'Just Us',
        aspect: 'portrait',
        placeholderHint: 'public/photos/memory-2.webp',
      },
      {
        id: 'mem-3',
        type: 'image',
        src: '/photos/memory-3.webp',
        caption: 'Un kooda nikkura ovvoru second-um special dhaan Suvii',
        dateLabel: 'My Favourite View',
        aspect: 'portrait',
        placeholderHint: 'public/photos/memory-3.webp',
      },
      {
        id: 'mem-4',
        type: 'image',
        src: '/photos/memory-4.webp',
        caption: 'Chinna chinna outings, periya sandhosham',
        dateLabel: 'Memories',
        aspect: 'portrait',
        placeholderHint: 'public/photos/memory-4.webp',
      },
      {
        id: 'mem-5',
        type: 'image',
        src: '/photos/suvii-3.webp',
        caption: 'Mirror selfie moments — always cute 🤍',
        dateLabel: 'Suvii',
        aspect: 'portrait',
        placeholderHint: 'public/photos/suvii-3.webp',
      },
      {
        id: 'mem-6',
        type: 'image',
        src: '/photos/suvii-4.webp',
        caption: 'Andha smile-ku eppovume oru magic irukku',
        dateLabel: 'Favourite',
        aspect: 'portrait',
        placeholderHint: 'public/photos/suvii-4.webp',
      },
      {
        id: 'mem-7',
        type: 'image',
        src: '/photos/suvii-5.webp',
        caption: 'Video call-la kooda namma chinna sandhosham',
        dateLabel: 'Long Distance',
        aspect: 'portrait',
        placeholderHint: 'public/photos/suvii-5.webp',
      },
      {
        id: 'mem-8',
        type: 'image',
        src: '/photos/suvii-6.webp',
        caption: 'Un simplicity dhaan enakku romba pudikkum 🤍',
        dateLabel: 'Always You',
        aspect: 'portrait',
        placeholderHint: 'public/photos/suvii-6.webp',
      },
      {
        id: 'mem-9',
        type: 'image',
        src: '/photos/memory-5.webp',
        caption: 'Namma rendu peroda chinna world 🤍',
        dateLabel: 'Us',
        aspect: 'square',
        placeholderHint: 'public/photos/memory-5.webp',
      },
    ] as MediaItem[],
    videoItem: {
      id: 'mem-video',
      type: 'video',
      src: '/videos/our-memory.webm',
      caption: 'Namma real moments — oru chinna video memory 🤍',
      dateLabel: 'Our Video',
      placeholderHint: 'public/videos/our-memory.webm',
    } as MediaItem,
  },

  chapter06: {
    number: 'Chapter 06',
    label: 'I Know I Have My Mistakes',
    title: 'Perfect Illa... Aana Unakkaga Better Aaganum Nu Aasai.',
    paragraphs: [
      'Suvii... Naanum perfect illa. En kitta sila habits irukku. Unakku pudikkaadha sila vishayangalum irukku.',
      'Nee sila vishayangal change panna sollumbodhu, naan udane purinjukkama irundhirukken. Adhanala namakkulla niraya sandaigal vandhirukku.',
      'Aana ippo naan oru vishayam sollanum...',
      'Enakku interest illaadha sila vishayangal kooda unakkaga purinjukittu try panna virumburen.',
      'Unakku pidikkura vishayangalaiyum naan konjam konjam-ah purinjukka kathukkanum.',
      'Un feelings-ah ignore pannaama irukka try panren.',
      'Naan solradhu mattum illa... en actions-la adha unakku kaattanum.',
    ],
  },

  chapter07: {
    number: 'Chapter 07',
    label: 'The Things I Know You Love',
    title: 'Unakku Pudicha Chinna Chinna Vishayangal...',
    paragraphs: [
      'Unakku namma rendu peroda photos status-la poduradhu romba pudikkum.',
      'White hearts poduva... un status style, un photos, un chinna chinna wishes ellame unakku special.',
      'Enakku status podradhu avlo interest illa. Aana unakku adhu evlo happiness kudukkumnu purinjukka try panren.',
      'Unakku pudikkura vishayangalai naanum konjam konjam-ah appreciate panna kathukkanum.',
    ],
    storyCards: [
      {
        handle: 'suvii.🤍',
        tag: 'Status Style',
        caption: 'Namma photos + White Heart 🤍',
        note: 'Unakku romba pudicha chinna sandhosham.',
      },
      {
        handle: 'barani.suvii',
        tag: 'Little Wishes',
        caption: 'Un chinna chinna aasaigal',
        note: 'Adhellam purinjukittu appreciate panna kathukkuren.',
      },
      {
        handle: 'forever.🤍',
        tag: 'White Hearts',
        caption: '🤍 🤍 🤍',
        note: 'Un favourite symbol — namma story-oda symbol.',
      },
    ],
  },

  chapter08: {
    number: 'Chapter 08',
    label: 'I Know Your Fear',
    title: 'Un Bayam Enakku Puriyudhu, Suvii...',
    paragraphs: [
      'Namakkulla caste difference irukku. Friends, family side-la irundhu namma relationship-ku support illaadha moments irukku.',
      'Adhanala unakku neraya bayam irukku nu enakku theriyum.',
      'Naan munnaadi sila poi solli maatirukken. Adhanala naanum oru naal unna vittutu poiduveno nu nee bayapadra.',
      'Andha bayathai naan easy-ah eduthukka maaten.',
      'Unakku nambikkai kudukkanum na adhu words-la mattum illa. Naan un kitta honest-ah irukkanum, en actions-la unakku nambikkai vara madhiri nadandhukkanum.',
      'Un feelings enakku mukkiyam Suvii.',
    ],
  },

  chapter09: {
    number: 'Chapter 09',
    label: 'Six Years From Now',
    title: '2026... To 2032... Our Dream. 🤍',
    paragraphs: [
      'Suvii... Unakku ennai marriage pannikanum nu evlo aasai irukkunu enakku theriyum.',
      'Enakkum oru naal unna en life partner-ah paakanum nu romba aasai.',
      'Innum 6 years kalichu, unna en wife-ah paakanum. Un kaiya pidichittu, namma rendu perum serndhu oru pudhu life start pannanum.',
      'Ippo namma munnadi niraya challenges irukkalam. Aana adhellam face panna naanum effort podanum.',
      'Unakku pudicha husband-ah, un feelings purinjukkura partner-ah maara naan try panren.',
      'Unakku naan kudukkura promise enna na...',
      'Unna love panradhu mattum illa, unakku nalla partner-ah irukka kathukkanum.',
      '2032-la indha 6 years memories-ah thirumbi paathu, namma rendu perum sirikkanum.',
      'Andha naal namma kanavu nijamaaganum nu naan manasara aasapadren.',
    ],
  },

  finalLetter: {
    number: 'Final Chapter',
    label: 'A Birthday Letter From Barani',
    title: 'One Last Thing, My White Heart...',
    songButtonLabel: 'A Song For You 🤍',
    envelopePrompt: 'Click to open your letter',
    salutation: 'Happy Birthday Suvii! 🤍',
    paragraphs: [
      'En life-la nee vandhadhukku apram evlo memories create aagirukku nu yosichu paatha romba happy-ah irukku.',
      'Namma first meet, first call, school days, chinna chinna sandaigal, 9 months pesama irundhadhu, thirumba serndhadhu... ellame enakku special.',
      'Naanum sila thappugal pannirukken. Sila neram unna purinjukkama irundhirukken. Aana unna hurt pannaama, un feelings-ah purinjukittu, unakkaga better person-ah maara virumburen.',
      'Unakku irukkura bayangal ellathayum naan ore naal-la poikka mudiyadhu. Aana unakku nambikkai kudukka daily effort poda mudiyum.',
      'Un dreams-ku support-ah irukkanum. Un happiness-la share pannanum. Un kooda innum niraya birthdays celebrate pannanum.',
      'Innum 6 years kalichu, unna en wife-ah paakanum nu enakku romba aasai.',
      'Kadaisi varaikkum unna vida maaten. Unakkaga iruppen. Un kooda irukka ennaala mudinja alavukku sincere-ah effort poduven.',
      'Nee enakku romba special Suvii.',
      'Happy Birthday, My White Heart!',
      'I Love You So Much! 🤍',
    ],
    signature: '— Un Barani',
    closingNote:
      '2022-la start aana namma story... 2032-la oru beautiful new chapter start aaganum. 🤍',
  },

  finalScreen: {
    title: 'Forever My White Heart 🤍',
    subtitle: 'Once again, Happy Birthday Suvii!',
    signatureLine1: 'With Love,',
    signatureLine2: 'Your Barani.',
    replayLabel: 'Replay Story',
  },
} as const;

