import type { Localized } from "./i18n";

/**
 * Help from the Foreign Employment Board's welfare fund, from the board's own
 * pages (feb.gov.np/walefare and the FAQ at feb.gov.np/chetanamulak), read on
 * the date below. Amounts are left out on purpose: the board changes them by
 * decision, so customers are sent to the board or to us to confirm.
 */
export const WELFARE_SOURCE = {
  url: "https://feb.gov.np/walefare",
  checked: "2026-12-13",
};

export interface WelfareBenefit {
  id: string;
  title: Localized;
  who: Localized;
  deadline?: Localized;
  documents: Localized[];
}

export const WELFARE_BENEFITS: WelfareBenefit[] = [
  {
    id: "death",
    title: { ne: "विदेशमा मृत्यु भएमा परिवारलाई आर्थिक सहायता", en: "Financial help for the family after a death abroad" },
    who: {
      ne: "मृतक कामदारका नजिकका हकवालाले बोर्ड वा आफ्नो स्थानीय तह (गाउँपालिका/नगरपालिका) मार्फत निवेदन दिने।",
      en: "The worker's next of kin apply to the board, or through their local municipality.",
    },
    deadline: {
      ne: "नेपालमा शव प्राप्त भएको १ वर्षभित्र निवेदन दिइसक्नुपर्छ।",
      en: "Apply within 1 year of receiving the body in Nepal.",
    },
    documents: [
      { ne: "करारनामा / सम्झौता पत्र", en: "Employment contract" },
      { ne: "मृतकको Passport (Photo Page र श्रम Sticker भएको Page) वा Travel Document", en: "The worker's passport (photo page and labour sticker) or travel document" },
      { ne: "श्रम स्वीकृतिको प्रतिलिपि", en: "Copy of the labour approval" },
      { ne: "गन्तव्य देशको दूतावास वा अस्पतालको मृत्यु सम्बन्धी पत्र", en: "Death letter from the embassy or hospital abroad" },
      { ne: "शवको भन्सार कागज", en: "Customs paper for the body" },
      { ne: "मृत्यु दर्ता Certificate र नाता प्रमाणित Certificate", en: "Death registration and relationship certificate" },
      { ne: "मृतक र निवेदकको नागरिकताको प्रतिलिपि, निवेदकको १ प्रति Passport Size Photo", en: "Citizenship copies of the worker and the applicant, and 1 passport photo of the applicant" },
      { ne: "अविवाहित भए अविवाहित प्रमाणित; घटनाबाट मृत्यु भए प्रहरी सर्जमिन मुचुल्का", en: "Unmarried certificate if unmarried; police report if the death was an incident" },
      { ne: "निवेदकको \"क\" वर्गको Bank खाताको विवरण", en: "Applicant's bank account at a class \"A\" bank" },
    ],
  },
  {
    id: "injury",
    title: { ne: "अङ्गभङ्ग भएर फर्किएमा आर्थिक सहायता", en: "Help after returning with a disabling injury" },
    who: {
      ne: "अङ्गभङ्ग भएर विदेशमा काम गर्न नसक्ने गरी फर्किएका कामदार आफैँ बोर्डमा उपस्थित भएर निवेदन दिने। आउन नसके स्थानीय तहको सिफारिस, मञ्जुरी र नाता प्रमाणसहित परिवारले दिन सक्छन्।",
      en: "The worker applies in person at the board. If they cannot come, family can apply with a local-level recommendation, consent letter and proof of relationship.",
    },
    deadline: {
      ne: "नेपाल फर्किएको १ वर्षभित्र निवेदन नदिए सहायता पाइँदैन।",
      en: "No help is given unless you apply within 1 year of returning to Nepal.",
    },
    documents: [
      { ne: "श्रम स्वीकृति पत्र र करारनामा", en: "Labour approval letter and contract" },
      { ne: "Passport (श्रम Sticker सहित) वा Travel Document", en: "Passport (with labour sticker) or travel document" },
      { ne: "विदेशमा उपचार गरेको कागज", en: "Treatment papers from abroad" },
      { ne: "नेपालको मान्यताप्राप्त अस्पतालमा उपचार गरेको र हालको अवस्था खुलेको कागज", en: "Treatment papers from a recognised hospital in Nepal showing the current condition" },
      { ne: "नेपाल फर्किएको Flight Ticket", en: "Air ticket back to Nepal" },
      { ne: "चोट देखिने स्पष्ट Photo (भए), १ प्रति Passport Size Photo, नागरिकताको प्रतिलिपि", en: "Clear photo of the injury (if any), 1 passport photo, citizenship copy" },
      { ne: "\"क\" वर्गको Bank खाताको विवरण", en: "Bank account at a class \"A\" bank" },
    ],
  },
  {
    id: "illness",
    title: { ne: "कामदारको परिवारलाई गम्भीर रोगको उपचार सहयोग", en: "Treatment help for a worker's family member with a serious illness" },
    who: {
      ne: "विदेशमा श्रम स्वीकृति लिएर गएका कामदारको परिवारमा क्यान्सर, मृगौला फेल, मुटुरोग, अल्जाइमर वा पार्किन्सन्स जस्ता रोग लागेमा। बिरामी आफैँ वा नजिकका हकवालाले स्थानीय तह वा बोर्डमा निवेदन दिने।",
      en: "For a family member of a worker abroad with cancer, kidney failure, heart disease, Alzheimer's or Parkinson's. The patient or next of kin applies at the local level or the board.",
    },
    documents: [
      { ne: "कामदारको श्रम स्वीकृति र Passport को प्रतिलिपि (श्रम Sticker सहित)", en: "The worker's labour approval and passport copy (with labour sticker)" },
      { ne: "विदेश गएको प्रस्थान छाप (Departure sticker) को प्रमाण", en: "Proof of the departure stamp" },
      { ne: "नाता प्रमाणित Certificate", en: "Relationship certificate" },
      { ne: "अस्पतालको रोग पहिचान (diagnosis) गरेको कागज", en: "Hospital diagnosis papers" },
      { ne: "बिरामीको नागरिकता (नाबालक भए जन्म दर्ता), १ प्रति Passport Size Photo", en: "Patient's citizenship (birth certificate if a minor), 1 passport photo" },
      { ne: "आर्थिक अवस्था कमजोर भएको स्वघोषणा र स्थानीय तहको सिफारिस", en: "Self-declaration of financial hardship and a local-level recommendation" },
      { ne: "\"क\" वर्गको Bank खाताको विवरण", en: "Bank account at a class \"A\" bank" },
    ],
  },
  {
    id: "body",
    title: { ne: "शव नेपाल ल्याउन र घरसम्म पुर्‍याउन सहयोग", en: "Bringing a body home to Nepal" },
    who: {
      ne: "बोर्डले दूतावासमार्फत शव नेपाल झिकाउन सहयोग गर्छ, र त्रिभुवन Airport देखि घरसम्म निःशुल्क पुर्‍याउँछ। परिवारले बोर्ड वा स्थानीय तहमा सम्पर्क गर्ने।",
      en: "The board helps bring the body home through the embassy, and carries it free from Tribhuvan airport to the home. The family contacts the board or the local level.",
    },
    documents: [
      { ne: "कामदारको Passport वा नागरिकताको प्रतिलिपि", en: "The worker's passport or citizenship copy" },
      { ne: "काम गर्ने कम्पनीको नाम, ठेगाना र Phone Number", en: "The employer's name, address and phone number" },
      { ne: "निवेदकको परिचयपत्र; शव आइपुग्ने मिति र समय (घरसम्म पुर्‍याउन)", en: "The applicant's ID; the date and time the body arrives (for transport home)" },
    ],
  },
  {
    id: "scholarship",
    title: { ne: "बालबालिकाका लागि छात्रवृत्ति", en: "Scholarships for children" },
    who: {
      ne: "मृत्यु, अङ्गभङ्ग वा गम्भीर बिरामीका कारण बोर्डबाट पूरा (१००%) सहायता पाएका कामदारका १८ वर्षमुनिका छोराछोरी (नर्सरीदेखि कक्षा १२ सम्म)। बोर्डले हरेक वर्ष सूचना निकाल्छ; विद्यालय र स्थानीय तहमार्फत निवेदन जान्छ।",
      en: "Children under 18 (nursery to class 12) of workers whose families received full (100%) help from the board. The board publishes a notice every year; applications go through the school and the local level.",
    },
    documents: [
      { ne: "छात्रवृत्तिको निवेदन Form र कामदारको Passport को प्रतिलिपि", en: "Scholarship application form and the worker's passport copy" },
      { ne: "पहिलो पटक भए: मृत्यु Certificate वा चिकित्सकको Certificate", en: "First time: death certificate or doctor's certificate" },
      { ne: "विद्यार्थीको जन्म दर्ता र कामदार–अभिभावक–विद्यार्थीको नाता खुल्ने Certificate", en: "The student's birth certificate and proof of the worker–parent–student relationship" },
    ],
  },
];

export const WELFARE_OTHER: Localized[] = [
  { ne: "विदेशमा अलपत्र परेका कामदारको उद्धार", en: "Rescue of workers stranded abroad" },
  { ne: "विदेशमा जेल परेका कामदारको कानुनी प्रतिरक्षाका लागि सहयोग", en: "Help with legal defence for workers jailed abroad" },
  { ne: "टेलिमेडिसिन (Phone बाट स्वास्थ्य परामर्श)", en: "Telemedicine (health advice by phone)" },
];

export const WELFARE_CONTACTS: { label: Localized; value: string; href: string }[] = [
  { label: { ne: "गुनासो र सहायता (निःशुल्क)", en: "Complaints and help (free)" }, value: "1141", href: "tel:1141" },
  { label: { ne: "बोर्डको कार्यालय, बबरमहल", en: "Board office, Babarmahal" }, value: "01-5320311", href: "tel:+97715320311" },
  { label: { ne: "दाबीको Payment अवस्था बुझ्न", en: "Claim payment status" }, value: "9851361448", href: "tel:+9779851361448" },
  { label: { ne: "कल्याणकारी कोषको Email", en: "Welfare fund email" }, value: "welfare@feb.gov.np", href: "mailto:welfare@feb.gov.np" },
];
