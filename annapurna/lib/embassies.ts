import type { Localized } from "./i18n";

export interface EmbassyLine {
  label: Localized;
  value: string;
  href: string;
  /** Hotlines and emergency lines are shown in red. */
  urgent?: boolean;
}

export interface Mission {
  name: Localized;
  address: string;
  lines: EmbassyLine[];
  website: string;
}

/** Each country's Nepali mission. When Nepal has no embassy there, `coveredFrom` says which one serves it. */
export interface EmbassyEntry {
  mission?: Mission;
  coveredFrom?: Localized;
}

export const EMBASSIES_CHECKED = "2026-12-13";
export const MOFA_ACCREDITATION = "https://mofa.gov.np/pages/concurrent-accreditation-20/";

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;
const line = (ne: string, en: string, value: string, urgent = false): EmbassyLine => ({
  label: { ne, en },
  value,
  href: tel(value),
  urgent,
});
const mail = (ne: string, en: string, value: string): EmbassyLine => ({ label: { ne, en }, value, href: `mailto:${value}` });

const BERLIN: Mission = {
  name: { ne: "नेपाली राजदूतावास, बर्लिन (जर्मनी)", en: "Embassy of Nepal, Berlin (Germany)" },
  address: "Guerickestrasse 27, 10587 Berlin, Germany",
  lines: [line("Phone", "Phone", "+49 30 34359920"), mail("कन्सुलर Email", "Consular email", "consular.berlin@mofa.gov.np")],
  website: "https://de.nepalembassy.gov.np/",
};

const TEL_AVIV: Mission = {
  name: { ne: "नेपाली राजदूतावास, तेल अभिभ (इजरायल)", en: "Embassy of Nepal, Tel Aviv (Israel)" },
  address: "Textile Center Building, 14th Floor, 2 Kaufman St., Tel Aviv 6801294, Israel",
  lines: [line("Phone", "Phone", "+972 3-510-0111"), mail("Email", "Email", "Telaviv@NepalEmbassyil.com")],
  website: "https://il.nepalembassy.gov.np/",
};

const NEW_DELHI: Mission = {
  name: { ne: "नेपाली राजदूतावास, नयाँ दिल्ली (भारत)", en: "Embassy of Nepal, New Delhi (India)" },
  address: "Barakhamba Road, New Delhi 110001, India",
  lines: [
    line("Phone", "Phone", "+91 11 2347 6200"),
    line("कार्यालय समयबाहिर आपत्कालीन कन्सुलर", "After-hours consular emergency", "+91 89296 01925", true),
    mail("Email", "Email", "eonnewdelhi@mofa.gov.np"),
  ],
  website: "https://in.nepalembassy.gov.np/",
};

const COLOMBO: Mission = {
  name: { ne: "नेपाली राजदूतावास, कोलम्बो (श्रीलंका)", en: "Embassy of Nepal, Colombo (Sri Lanka)" },
  address: "19-A/2, Alfred Place, Colombo 03, Sri Lanka",
  lines: [line("Phone", "Phone", "+94 11-268-9656"), mail("Email", "Email", "eoncolombo@mofa.gov.np")],
  website: "https://lk.nepalembassy.gov.np/",
};

const CANBERRA: Mission = {
  name: { ne: "नेपाली राजदूतावास, क्यानबेरा (अष्ट्रेलिया)", en: "Embassy of Nepal, Canberra (Australia)" },
  address: "22 Kareelah Vista, O'Malley, Canberra ACT 2606, Australia",
  lines: [
    mail("कन्सुलर काम", "Consular matters", "consular.canberra@mofa.gov.np"),
    mail("Passport", "Passports", "gunaso.eoncanberra@mofa.gov.np"),
  ],
  website: "https://au.nepalembassy.gov.np/",
};

export const EMBASSIES: Record<string, EmbassyEntry> = {
  qa: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, दोहा", en: "Embassy of Nepal, Doha" },
      address: "Zone 56, Rawdat Umm Al-Theyab Street, Street 681, Abu Hamour (Ain Khaled), Doha, Qatar",
      lines: [
        line("Phone", "Phone", "+974 4467 5681"),
        line("Phone", "Phone", "+974 4417 1962"),
        mail("श्रमसम्बन्धी Email", "Labour email", "labour.doha@mofa.gov.np"),
        mail("अन्य Email", "Other email", "eondoha@mofa.gov.np"),
      ],
      website: "https://qa.nepalembassy.gov.np/",
    },
  },
  sa: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, रियाद", en: "Embassy of Nepal, Riyadh" },
      address: "Al Urubah Street, Al Jouf Road, Sulaimania, P.O. Box 94384, Riyadh 11693, Saudi Arabia",
      lines: [
        line("श्रम शाखा Hotline", "Labour branch hotline", "0559389600", true),
        line("Phone", "Phone", "+966 11 461 1108"),
        line("श्रम शाखा", "Labour branch", "011 288 3795"),
        mail("Email", "Email", "eonriyadh@mofa.gov.np"),
      ],
      website: "https://sa.nepalembassy.gov.np/",
    },
  },
  ae: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, अबुधाबी", en: "Embassy of Nepal, Abu Dhabi" },
      address: "Villa 5, Plot 1, Sector 19_2, Al Aradah Street, Al Nahyan Area, Abu Dhabi, UAE",
      lines: [
        line("अत्यावश्यक कामका लागि मात्र", "Urgent matters only", "+971 2 634 4385", true),
        line("Phone", "Phone", "+971 2 634 4767"),
        line("श्रम सहचारी (WhatsApp Message मात्र)", "Labour attaché (WhatsApp text only)", "+971 50 989 3190"),
        mail("श्रम, उजुरी र समुदाय", "Labour, complaints and community", "support.abudhabi@mofa.gov.np"),
      ],
      website: "https://ae.nepalembassy.gov.np/",
    },
  },
  kw: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, कुवेत", en: "Embassy of Nepal, Kuwait" },
      address: "Al-Jabriya, Block 8, Street 13, Building 514, Kuwait",
      lines: [
        line("Hotline", "Hotline", "+965 6100 8956", true),
        line("Phone", "Phone", "+965 2532 1603"),
        mail("Email", "Email", "eonkuwait@mofa.gov.np"),
      ],
      website: "https://kw.nepalembassy.gov.np/",
    },
  },
  bh: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, मनामा", en: "Embassy of Nepal, Manama" },
      address: "Villa 2397, Road 2437, Area 324, Juffair, Manama, Bahrain",
      lines: [
        line("Phone", "Phone", "+973 1772 5583"),
        line("WhatsApp", "WhatsApp", "+973 3339 4103"),
        mail("Email", "Email", "eonmanama@mofa.gov.np"),
      ],
      website: "https://bh.nepalembassy.gov.np/",
    },
  },
  om: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, मस्कट", en: "Embassy of Nepal, Muscat" },
      address: "Villa 2294, Way 2830, Shatti Al-Qurum, Muscat, Oman",
      lines: [
        line("Hotline (२४ घण्टा, WhatsApp पनि)", "Hotline (24 hours, also WhatsApp)", "+968 7159 2490", true),
        line("Phone (कार्यालय समयमा)", "Phone (office hours)", "+968 2469 6177"),
        mail("श्रम शाखाको Email", "Labour wing email", "eonmuscatlabour@mofa.gov.np"),
      ],
      website: "https://om.nepalembassy.gov.np/",
    },
  },
  my: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, क्वालालम्पुर", en: "Embassy of Nepal, Kuala Lumpur" },
      address: "Wisma Paradise, 63 Jalan Ampang, 50450 Kuala Lumpur, Malaysia",
      lines: [
        line("Hotline", "Hotline", "+60 11-6204 7676", true),
        line("मृत्यु र क्षतिपूर्ति", "Deaths and compensation", "+60 3-5887 3945"),
        line("श्रम, जेल र हिरासत", "Labour, jail and detention", "+60 3-5887 7846"),
        mail("श्रम समस्याको Email", "Labour problems email", "labour.eonkl@mofa.gov.np"),
      ],
      website: "https://my.nepalembassy.gov.np/",
    },
  },
  jp: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, टोकियो", en: "Embassy of Nepal, Tokyo" },
      address: "6-20-28 Shimomeguro, Fukukawa House B, Meguro-ku, Tokyo 153-0064, Japan",
      lines: [line("Phone", "Phone", "+81 3-3713-6241"), mail("Email", "Email", "eontokyo@mofa.gov.np")],
      website: "https://jp.nepalembassy.gov.np/",
    },
  },
  kr: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, सिओल", en: "Embassy of Nepal, Seoul" },
      address: "서울특별시 성북구 성북동 선잠로2길 19",
      lines: [
        line("Toll Free", "Toll-free", "+82 2-3789-9770", true),
        mail("श्रमिक र विद्यार्थीका कानुनी समस्या", "Legal issues of workers and students", "legal.eonseoul@mofa.gov.np"),
        mail("Email", "Email", "eonseoul@mofa.gov.np"),
      ],
      website: "https://kr.nepalembassy.gov.np/",
    },
  },
  il: { mission: TEL_AVIV },
  mv: { mission: COLOMBO, coveredFrom: { ne: "माल्दिभ्समा नेपाली दूतावास छैन। कोलम्बोस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in the Maldives. The embassy in Colombo covers it." } },
  ro: { mission: BERLIN, coveredFrom: { ne: "रोमानियामा नेपाली दूतावास छैन। बर्लिनस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Romania. The embassy in Berlin covers it." } },
  cy: { mission: TEL_AVIV, coveredFrom: { ne: "साइप्रसमा नेपाली दूतावास छैन। तेल अभिभस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Cyprus. The embassy in Tel Aviv covers it." } },
  pl: { mission: BERLIN, coveredFrom: { ne: "पोल्याण्डमा नेपाली दूतावास छैन। बर्लिनस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Poland. The embassy in Berlin covers it." } },
  pt: {
    mission: {
      name: { ne: "नेपाली राजदूतावास, लिस्बन", en: "Embassy of Nepal, Lisbon" },
      address: "Rua Pero de Alenquer 29, 1400-069 Lisbon, Portugal",
      lines: [line("Phone", "Phone", "+351 213 011 308"), mail("Email", "Email", "eonlisbon@mofa.gov.np")],
      website: "https://pt.nepalembassy.gov.np/",
    },
  },
  mu: { mission: NEW_DELHI, coveredFrom: { ne: "मौरिससमा नेपाली दूतावास छैन। नयाँ दिल्लीस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Mauritius. The embassy in New Delhi covers it." } },
  sc: { mission: NEW_DELHI, coveredFrom: { ne: "सेसेल्समा नेपाली दूतावास छैन। नयाँ दिल्लीस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Seychelles. The embassy in New Delhi covers it." } },
  rs: { mission: BERLIN, coveredFrom: { ne: "सर्बियामा नेपाली दूतावास छैन। बर्लिनस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Serbia. The embassy in Berlin covers it." } },
  mt: { coveredFrom: { ne: "माल्टामा नेपाली दूतावास छैन। स्पेनको मड्रिडस्थित दूतावासले हेर्छ। त्यसको सम्पर्क Official रूपमा भेटिएन, त्यसैले परराष्ट्र मन्त्रालयमा सोध्नुहोस्।", en: "Nepal has no embassy in Malta. The embassy in Madrid, Spain covers it. We could not find its official contacts, so ask the Ministry of Foreign Affairs." } },
  md: {
    mission: {
      name: { ne: "नेपाली राजदूतावास तथा स्थायी नियोग, भियना (अस्ट्रिया)", en: "Embassy and Permanent Mission of Nepal, Vienna (Austria)" },
      address: "Schwindgasse 5/1/6, 1040 Wien, Austria",
      lines: [
        line("Phone", "Phone", "+43 1 2350275-01"),
        line("कन्सुलर काम", "Consular matters", "+43 1 2350275-21"),
        mail("कन्सुलर Email", "Consular email", "consular@nepalmission.at"),
      ],
      website: "https://at.nepalembassy.gov.np/",
    },
    coveredFrom: { ne: "मोल्डोभामा नेपाली दूतावास छैन। भियनास्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Moldova. The embassy in Vienna covers it." },
  },
  tr: { mission: NEW_DELHI, coveredFrom: { ne: "टर्कीमा नेपाली दूतावास छैन। नयाँ दिल्लीस्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in Türkiye. The embassy in New Delhi covers it." } },
  nz: { mission: CANBERRA, coveredFrom: { ne: "न्यूजिल्याण्डमा नेपाली दूतावास छैन। क्यानबेरास्थित दूतावासले हेर्छ।", en: "Nepal has no embassy in New Zealand. The embassy in Canberra covers it." } },
};

/** The Ministry of Foreign Affairs in Kathmandu, for when a mission cannot be reached. */
export const MOFA_LINES: EmbassyLine[] = [
  line("परराष्ट्र मन्त्रालय, काठमाडौँ", "Ministry of Foreign Affairs, Kathmandu", "+977-1-4200182"),
  mail("मन्त्रालयको Email", "Ministry email", "info@mofa.gov.np"),
];
