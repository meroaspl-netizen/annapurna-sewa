// Nepali lives at the root path, English under /en. Both render the same
// components; only the strings below and the files in content/ differ.

export const LANGS = ["ne", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Localized<T = string> = Record<Lang, T>;

export const PATHS = {
  home: { ne: "/", en: "/en" },
  notices: { ne: "/suchana", en: "/en/suchana" },
  shram: { ne: "/shram", en: "/en/shram" },
  newShram: { ne: "/naya-shram", en: "/en/naya-shram" },
  ticket: { ne: "/ticket", en: "/en/ticket" },
  ssf: { ne: "/ssf", en: "/en/ssf" },
  police: { ne: "/police", en: "/en/police" },
  passport: { ne: "/passport", en: "/en/passport" },
  faq: { ne: "/faq", en: "/en/faq" },
  refund: { ne: "/refund", en: "/en/refund" },
  ask: { ne: "/sodhnuhos", en: "/en/sodhnuhos" },
  ssfHospitals: { ne: "/ssf-aspatal", en: "/en/ssf-aspatal" },
} as const satisfies Record<string, Localized>;

const ne = {
  businessName: "अन्नपूर्ण सेवा",
  tagline: "व्यावसायिक सेवाका लागि तपाईंको भरपर्दो साथी",
  headerTagline: "Annapurna Sewa · व्यावसायिक सेवा",
  switchLanguage: "View this page in English",
  welcome: "अन्नपूर्ण सेवामा स्वागत छ",

  notice: "सूचना",
  important: "महत्त्वपूर्ण",
  show: "देखाउनुहोस्",
  hide: "लुकाउनुहोस्",
  open: "हेर्नुहोस्",
  allNotices: "सबै सूचना हेर्नुहोस्",
  noticeStripLabel: "महत्त्वपूर्ण सूचना",
  noticeDetails: "प्रक्रिया हेर्नुहोस्",
  noticeAll: "सबै सूचना",
  noticesTitle: "सूचनाहरू",
  noticesIntro:
    "श्रम स्वीकृति, टिकट र हाम्रा सेवासम्बन्धी सूचनाहरू। नयाँ सूचना सबैभन्दा माथि छ।",
  noNotices: "अहिले कुनै सूचना छैन।",
  backHome: "मुख्य पेजमा फर्कनुहोस्",

  promiseTitle: "पहिले हामी सिकाउँछौँ, तपाईं आफैँ गर्न सक्नुहुन्छ।",
  promiseText: "आफैँ गर्न नसक्नेलाई मात्र सामान्य सेवा सहजीकरण शुल्कमा सहयोग गर्छौँ।",
  promiseFees: "शुल्क पहिल्यै हेर्नुहोस्",

  heroTitle: "वैदेशिक रोजगार एपसँग आबद्ध संस्था",
  partnerNote:
    "वैदेशिक रोजगार एप साझा सवाल मिडियाद्वारा सञ्चालित निजी एप हो। यो र अन्नपूर्ण सेवा सरकारी निकाय होइनन्।",
  heroSubtitle: "व्यावसायिक सेवाका लागि तपाईंको भरपर्दो साथी",
  heroPre: "",
  heroService1: "श्रम नवीकरण सहजीकरण",
  heroMid: " र ",
  heroService2: "हवाई टिकट बुकिङ",
  heroPost: "मा छिटो, भरपर्दो र उत्कृष्ट सेवा, न्यूनतम सेवा सहजीकरण शुल्कमा।",
  heroQuestion:
    "तपाईंको श्रम नवीकरण गर्ने समय भएको छ? टिकट काट्न गाह्रो भइरहेको छ? हामी तपाईंलाई सहयोग गर्न यहाँ छौं।",

  statCountries: "देशमा सेवा",
  statAppDownloads: "हामी आबद्ध वैदेशिक रोजगार एपको डाउनलोड",
  statYears: "वर्षको अनुभव",
  statTikTok: "TikTok फलोअर",

  teamLabel: "हाम्रो टिम",
  directorLabel: "सञ्चालकको सन्देश",
  directorRead: "पूरा सन्देश पढ्नुहोस्",
  bannerNotGovernment: "अन्नपूर्ण सेवा निजी सहजीकरण संस्था हो, सरकारी निकाय होइन।",
  teamTitle: "अन्नपूर्ण सेवाका सदस्यहरू",
  teamNote: "तपाईंको कामप्रति समर्पित टिम",

  faqTitle: "बारम्बार सोधिने प्रश्नहरू",
  faqCategory: "प्रश्नको विषय",
  faqPermit: "श्रम नवीकरण",
  faqFlight: "हवाई टिकट",
  faqSsf: "सामाजिक सुरक्षा कोष",
  faqPageIntro: "श्रम नवीकरण, हवाई टिकट र सामाजिक सुरक्षा कोषबारे धेरैले सोध्ने प्रश्न र उत्तर। विषय छानेर प्रश्न थिच्नुहोस्।",
  tileFaqTitle: "प्रश्न छ? बारम्बार सोधिने प्रश्नहरू",
  tileFaqText: "कागजात, समय, शुल्क र प्रक्रियाका छोटा उत्तर एकै ठाउँमा।",
  tileRefundTitle: "रिफन्ड नीति: कहिले, कति फिर्ता हुन्छ?",
  tileRefundText: "पैसा पठाउनुअघि एकपटक पढ्नुहोस्।",
  refundPageTitle: "रिफन्ड नीति",
  refundPageIntro: "अन्नपूर्ण सेवा प्रा. लि. को रिफन्ड नीति। हरेक भाग थिचेर पढ्नुहोस्।",

  askTitle: "प्रश्न सोध्नुहोस्",
  askPageIntro: "आफ्नो प्रश्न लेख्नुहोस्। हाम्रा प्रश्नोत्तर र सेवा पेजबाट मिल्दो उत्तर तुरुन्तै देखिन्छ।",
  askLabel: "तपाईंको प्रश्न",
  askPlaceholder: "जस्तै: श्रम नवीकरणमा कति लाग्छ?",
  askPopular: "धेरैले सोध्ने प्रश्न:",
  askChip1: "श्रम नवीकरणमा कति लाग्छ?",
  askChip2: "कुन कागजात चाहिन्छ?",
  askChip3: "SSF मा के सुविधा पाइन्छ?",
  askChip4: "पैसा फिर्ता हुन्छ?",
  askResults: "{count} वटा मिल्दो उत्तर",
  askNone: "मिल्दो उत्तर भेटिएन। अर्को शब्दमा खोज्नुहोस्, वा तलको बटनबाट हामीलाई सिधै सोध्नुहोस्।",
  askReadMore: "पूरा पेज हेर्नुहोस्",
  askStillNeed: "उत्तर भेटिएन, वा अझै प्रश्न छ?",
  askWhatsApp: "यो प्रश्न WhatsApp मा सोध्नुहोस्",
  askMessage: "नमस्कार, मेरो प्रश्न: {question}",
  askMessageEmpty: "नमस्कार, मलाई एउटा प्रश्न सोध्नु थियो।",
  askNote: "यी उत्तर हाम्रै वेबसाइटका हुन्, AI होइन। तपाईंले लेखेको प्रश्न कतै पठाइँदैन र राखिँदैन। पासपोर्ट नम्बर जस्ता व्यक्तिगत विवरण नलेख्नुहोस्।",
  searchTopicPage: "सेवा पेज",
  tileAskTitle: "जे पनि सोध्नुहोस्: उत्तर तुरुन्तै खोज्नुहोस्",
  tileAskText: "प्रश्न लेख्नुहोस्, हाम्रा प्रश्नोत्तरबाट मिल्दो उत्तर देखिन्छ।",

  footerTagline: "व्यावसायिक सेवा • भरपर्दो र विश्वसनीय",
  footerRegistration: "कम्पनी दर्ता नं.",
  footerOnlineHours: "अनलाइन सेवा: हप्ताको ७ दिनै",
  footerOfficeHours: "कार्यालय: आइतबार–शुक्रबार, बिहान १० – दिउँसो ४ बजे",
  footerFollow: "हाम्रो आधिकारिक पेज:",
  footerWhatsApp: "WhatsApp मा सम्पर्क गर्नुहोस्",
  footerResponse: "छिटो जवाफ • व्यावसायिक सेवा",
  rights: "सर्वाधिकार सुरक्षित।",

  whatsAppLabel: "WhatsApp मा सम्पर्क गर्नुहोस्",
  toastWait: "कृपया एकछिन पर्खेर फेरि थिच्नुहोस्",
  toastWhatsApp: "WhatsApp खुल्दैछ। त्यहाँ Send थिचेर सन्देश पठाउनुहोस्।",

  calcButton: "श्रम रिन्यु क्याल्कुलेटर",
  whatsAppTapHint: "यहाँ थिच्नुहोस्",
  countryAsk: "🌍 तपाईं कुन देशको श्रम नवीकरण गर्न चाहनुहुन्छ?",
  countryHint: "आफ्नो देश थिच्नुहोस्, चाहिने कागजात तुरुन्तै हेर्नुहोस्",
  countryTitle: "{country}: श्रम नवीकरणका मुख्य कागजात",
  countryPassport: "पासपोर्टको फोटो भएको पेज (कम्तीमा ६ महिना म्याद बाँकी)",
  countryChanged: "कम्पनी परिवर्तन भए: नयाँ कम्पनीको सम्झौता पत्र (Agreement)",
  countryNewNote: "अर्को देश जाँदै हुनुहुन्छ, वा पहिलो पटक जाँदै हुनुहुन्छ भने नवीकरण होइन, नयाँ श्रम चाहिन्छ।",
  countryNewLink: "नयाँ श्रम हेर्नुहोस् →",
  countryFees: "शुल्क हेर्नुहोस्",
  countrySend: "WhatsApp मा पठाउनुहोस्",
  countryMessage: "नमस्कार, म {country} मा छु। मलाई श्रम नवीकरणमा सहयोग चाहियो।\n\nम कागजातका फोटो यहीँ पठाउँछु।",
  calcTitle: "श्रम स्वीकृति शुल्क क्याल्कुलेटर",
  calcClose: "क्याल्कुलेटर बन्द गर्नुहोस्",
  calcBy: "हिसाब गर्ने तरिका",
  calcByGroup: "उमेर समूहबाट",
  calcByDate: "जन्ममितिबाट",
  calcGroup: "आफ्नो उमेर समूह छान्नुहोस्",
  calcDate: "जन्म मिति (A.D.)",
  calcDateHint: "पासपोर्टमा लेखिएको जन्म मिति राख्नुहोस्।",
  calcYourAge: "तपाईंको उमेर: {years} वर्ष {months} महिना",
  calcSame: "कम्पनी उही",
  calcSameHint: "पहिला श्रम गरेकै कम्पनी",
  calcChanged: "कम्पनी परिवर्तन",
  calcChangedHint: "फरक कम्पनी वा नाम परिवर्तन",
  calcOutOfRange:
    "यो क्याल्कुलेटर १८ वर्षदेखि ६४ वर्षमुनिका लागि हो। जन्म मिति जाँच्नुहोस् वा WhatsApp मा सोध्नुहोस्।",
  calcWhatsAppMessage:
    "नमस्कार सर, म श्रम स्वीकृति नवीकरणको शुल्क सम्बन्धमा सम्पर्क गरेको हुँ।",

  feeTitle: "श्रम नवीकरणको कुल शुल्क",
  feeIntro: "तपाईंले तिर्ने जम्मा रकम, नेपाली रुपैयाँमा।",
  feeAge: "उमेर",
  payTitle: "पैसा पठाउनुअघि पढ्नुहोस्",
  payCheck: "तपाईंको काम नवीकरण हो कि नयाँ श्रम, पहिले हामीसँग पक्का गर्नुहोस्।",
  payStop: "पैसा पठाएपछि आफैँले काम रोके रु ४५० काटेर बाँकी फिर्ता हुन्छ।",
  payGovernment: "सरकारी प्रणालीमा तिरिसकेको रकम हामीले फिर्ता गर्न सक्दैनौँ।",
  payPolicy: "पूरा रिफन्ड नीति हेर्नुहोस्",
  feeIncluded:
    "सबै शुल्क यसैमा समावेश छ, थप तिर्नु पर्दैन। यसमध्ये हाम्रो शुल्क रु {from} मात्र हो (कम्पनी परिवर्तन भए रु {to})। बाँकी सरकारी प्रणालीमा जाने रकम र रु {online} अनलाइन भुक्तानी शुल्क हो।",
  splitTitle: "तपाईंको पैसा कहाँ जान्छ?",
  splitIntro:
    "बीमा, कल्याणकारी कोष र सामाजिक सुरक्षा कोषको रकम सरकारी प्रणालीमा जान्छ। बाँकी मात्र हाम्रो शुल्क हो।",
  splitInsurance: "बीमा",
  splitWelfare: "कल्याणकारी कोष",
  splitSocialSecurity: "सामाजिक सुरक्षा कोष",
  splitGovernment: "सरकारी प्रणालीमा",
  splitOurs: "हाम्रो शुल्क",
  splitOursLine: "रु {from}, कम्पनी परिवर्तन भए रु {to}।",
  splitOursParts:
    "सेवा सहजीकरण शुल्क रु {facilitation}, बाँकी डकुमेन्टेसन तथा परामर्श शुल्क।",
  splitOnline: "अनलाइन भुक्तानी शुल्क",
  splitOnlineNote:
    "सरकारी रकम eSewa बाट तिर्दा लाग्ने शुल्क (कल्याणकारी कोष र सामाजिक सुरक्षा कोष)।",
  splitPartsLine:
    "सहजीकरण रु {facilitation} · डकुमेन्टेसन तथा परामर्श रु {documentation}",
  splitSameForAll:
    "कल्याणकारी कोष रु {welfare} र सामाजिक सुरक्षा कोष रु {ssf} सबै उमेरमा उही हो। उमेरअनुसार बीमा मात्र फरक हुन्छ।",
  splitNote: "सरकारी रकम सरकारले बदलेमा हामी यहाँ पनि तुरुन्तै बदल्छौँ।",
  feeChangedMeaning:
    "“कम्पनी परिवर्तन” भन्नाले पहिला श्रम गरेको भन्दा फरक कम्पनी, वा कम्पनीको नाम परिवर्तन भएको अवस्था बुझिन्छ।",

  permitAge: "तपाईंको उमेर",
  permitDocs: "चाहिने कागजात (WhatsApp मा पठाउनुहोस्)",
  permitCompany: "कम्पनी",
  permitTotal: "जम्मा लाग्ने रकम",
  permitTime: "लाग्ने समय",
  permitTimeNote: "सरकारी प्रणाली डाउन वा ढिलो भए बढी समय लाग्न सक्छ।",
  permitEmpty: "उमेर र कम्पनी छान्नुहोस्, रकम र समय यहीँ देखिन्छ।",
  permitError: "पहिले उमेर र कम्पनी दुवै छान्नुहोस्।",
  permitMessage: "नमस्कार, म श्रम स्वीकृति नवीकरण गर्न चाहन्छु।",
  permitMessageEnd: "कृपया आवश्यक कागजात र अर्को चरण बताइदिनुहोस्।",
  newApproval: "नयाँ श्रम गर्ने हो? प्रक्रिया र कागजात हेर्नुहोस् →",

  bookFrom: "कहाँबाट",
  bookTo: "कहाँसम्म",
  bookChoose: "एयरपोर्ट छान्नुहोस्",
  bookOther: "अन्य एयरपोर्ट",
  bookOtherName: "सहर वा एयरपोर्टको नाम",
  bookSwap: "कहाँबाट र कहाँसम्म साट्नुहोस्",
  bookDate: "जाने मिति",
  bookReturnDate: "फर्कने मिति",
  bookPassengers: "यात्रु संख्या",
  bookTrip: "यात्राको प्रकार",
  bookOneWay: "एकतर्फी",
  bookRoundTrip: "दुईतर्फी",
  bookNote:
    "भाडा र सेवा शुल्क टिकट काट्नुअघि नै बताउँछौँ। तपाईंले हुन्छ भनेपछि मात्र टिकट काट्छौँ।",
  bookFromError: "कहाँबाट जाने, छान्नुहोस्",
  bookToError: "कहाँसम्म जाने, छान्नुहोस्",
  bookSameError: "जाने र पुग्ने एयरपोर्ट एउटै हुन सक्दैन",
  bookDateError: "आज वा त्यसपछिको मिति छान्नुहोस्",
  bookReturnError: "फर्कने मिति जाने मितिभन्दा अघिको हुन सक्दैन",
  bookMessage: "नमस्कार, मलाई यो यात्राको टिकटको भाडा चाहियो।",
  bookMessageEnd: "कृपया भाडा र सेवा शुल्क बताइदिनुहोस्।",
  ssfTitle: "सामाजिक सुरक्षा कोष (SSF)",
  ssfAlertTitle: "३२ लाखभन्दा बढी आबद्ध, तर नियमित योगदान गर्ने धेरै कम",
  ssfAlert:
    "नियमित योगदान नगर्दा उपचार, दुर्घटना र परिवारको सुविधा गुम्न सक्छ। आफ्नो योगदान र KYC अहिले नै जाँच्नुहोस्।",
  ssfFaqTitle: "SSF: प्रश्न र उत्तर",
  kycTitle: "SSF को KYC अपडेट",
  kycSubtitle:
    "वैवाहिक स्थिति छान्नुहोस्, चाहिने कागजात हेर्नुहोस्, अनि WhatsApp मा पठाउनुहोस्।",
  kycStatus: "तपाईंको वैवाहिक स्थिति",
  kycMessageStatus: "वैवाहिक स्थिति",
  kycMarried: "विवाहित",
  kycUnmarried: "अविवाहित",
  kycDocsTitle: "चाहिने कागजात",
  kycEmpty: "वैवाहिक स्थिति छान्नुहोस्, चाहिने कागजातको सूची यहाँ देखिन्छ।",
  kycMatch: "नाम, जन्ममिति र बाबुआमाको नाम नागरिकतामा जस्तो छ, ठ्याक्कै त्यस्तै हुनुपर्छ।",
  kycError: "पहिले वैवाहिक स्थिति छान्नुहोस्",
  kycButton: "KYC का लागि WhatsApp मा पठाउनुहोस्",
  kycSendNote: "WhatsApp खुलेपछि कागजातका फोटो त्यहीँ पठाउनुहोस्।",
  kycPrivacy: "तपाईंका कागजात काम सकिएपछि हामी मेटाउँछौँ, अरू कसैलाई दिँदैनौँ।",
  kycMessage: "नमस्कार, मलाई सामाजिक सुरक्षा कोषको KYC अपडेट गर्न सहयोग चाहियो।",
  kycMessageEnd: "म कागजातका फोटो यहीँ पठाउँछु।",

  tilesTitle: "हाम्रा सेवा",
  tilesIntro: "आफूलाई चाहिने सेवा थिच्नुहोस्। हरेक सेवामा चाहिने कागजात, शुल्क र सिधै WhatsApp गर्ने बटन छ।",
  tilesEyebrow: "६ सेवा, एकै ठाउँमा",
  tilesInfoTitle: "प्रश्न छ? पैसा पठाउनुअघि सोध्नुहोस्, पढ्नुहोस्",
  trustFees: "शुल्क पहिल्यै प्रस्ट",
  trustWhatsApp: "WhatsApp बाटै सहयोग",
  trustTeach: "आफैँ गर्न पनि सिकाउँछौँ",
  trustRegistered: "दर्ता भएको कम्पनी",
  tileOpen: "हेर्नुहोस्",
  tileShramTitle: "श्रम नवीकरण: तपाईंको शुल्क कति?",
  tileShramText: "उमेर छान्नुहोस्, शुल्क, समय र कागजात एक क्लिकमा।",
  tileTicketTitle: "हवाई टिकट: नेपाली रुपैयाँमा, सजिलै",
  tileTicketText: "कहाँबाट कहाँ जाने, छान्नुहोस् र भाडा सोध्नुहोस्।",
  tileSsfTitle: "SSF KYC गर्नुभयो?",
  tileSsfText: "नगरे सुविधा रोकिन सक्छ। अहिले नै गर्नुहोस्।",
  shramPageTitle: "श्रम स्वीकृति नवीकरण",
  shramPageIntro:
    "उमेर र कम्पनी छान्नुहोस्। जम्मा शुल्क, लाग्ने समय र चाहिने कागजात तुरुन्तै देखिन्छ।",
  ticketPageTitle: "हवाई टिकट",
  ticketPageIntro:
    "कहाँबाट कहाँ जाने र कहिले जाने छान्नुहोस्। भाडा र सेवा शुल्क टिकट काट्नुअघि नै बताउँछौँ।",
  tileNewShramTitle: "पहिलो पटक विदेश जाँदै? नयाँ श्रमको पूरा प्रक्रिया",
  tileNewShramText:
    "देश परिवर्तन गर्ने वा भिजिटबाट फर्केकाका लागि पनि। चाहिने कागजात एकै ठाउँमा।",
  newShramTitle: "नयाँ श्रम स्वीकृति",
  newShramPageIntro:
    "पहिलो पटक वैदेशिक रोजगारीमा जाँदै हुनुहुन्छ, वा देश परिवर्तन गर्दै हुनुहुन्छ? आफ्नो अवस्था छान्नुहोस्, के गर्नुपर्छ र के कागजात चाहिन्छ, यहीँ हेर्नुहोस्।",
  newShramSubtitle:
    "आफ्नो अवस्था छान्नुहोस्, चाहिने कागजात हेर्नुहोस्, अनि WhatsApp मा पठाउनुहोस्।",
  newShramCase: "तपाईंको अवस्था",
  newShramMessageCase: "अवस्था",
  newShramFirst: "पहिलो पटक विदेश जाँदै",
  newShramChanged: "देश परिवर्तन वा भिजिटबाट फर्केको",
  newShramFirstBefore:
    "सबैभन्दा पहिले: तपाईंको भिसा सम्बन्धित देशको नेपाली दूतावास (Embassy) बाट प्रमाणित (आधिकारिक छापसहित) हुनुपर्छ, र दूतावासले भिसाको विवरण नेपालको वैदेशिक रोजगार विभागमा इमेलबाट पठाएको हुनुपर्छ।",
  newShramChangedBefore:
    "पहिले भिजिटमा गएर आएको, वा पहिले श्रम गरेको भन्दा फरक देश जाँदै हुनुहुन्छ भने पनि नयाँ श्रम नै गर्नुपर्छ। मेडिकल र ओरिएन्टेसन कक्षा पनि लिनुपर्छ।",
  newShramButton: "नयाँ श्रमका लागि WhatsApp मा पठाउनुहोस्",
  newShramMessage: "नमस्कार, मलाई व्यक्तिगत नयाँ श्रम स्वीकृतिमा सहयोग चाहियो।",
  tilePoliceTitle: "प्रहरी रिपोर्ट चाहियो? MOFA प्रमाणीकरणसहित",
  tilePoliceText: "चाहिने कागजात हेर्नुहोस्। आफैँ गर्न सक्नुहुन्छ, नसके हामी सहयोग गर्छौँ।",
  tilePassportTitle: "पासपोर्ट नयाँ वा नवीकरण? मिति बुक गरौँ",
  tilePassportText: "चाहिने कागजात हेर्नुहोस् र WhatsApp मा पठाउनुहोस्।",
  docsEmpty: "माथि एउटा छान्नुहोस्, चाहिने कागजातको सूची यहाँ देखिन्छ।",
  docsError: "पहिले माथि एउटा छान्नुहोस्",
  selfHelpLink: "आधिकारिक वेबसाइट खोल्नुहोस्",
  policeTitle: "नेपाल प्रहरी रिपोर्ट (Police Clearance)",
  policePageIntro:
    "विदेश जान वा भिसाका लागि नेपाल प्रहरीको प्रहरी रिपोर्ट, परराष्ट्र मन्त्रालय (MOFA) को प्रमाणीकरणसहित।",
  policeSubtitle:
    "वैवाहिक स्थिति छान्नुहोस्, चाहिने कागजात हेर्नुहोस्, अनि WhatsApp मा पठाउनुहोस्।",
  policeButton: "प्रहरी रिपोर्टका लागि WhatsApp मा पठाउनुहोस्",
  policeMessage:
    "नमस्कार, मलाई नेपाल प्रहरी रिपोर्ट (Police Clearance) र MOFA प्रमाणीकरणमा सहयोग चाहियो।",
  policeSelfHelp:
    "यो काम तपाईं आफैँ नेपाल प्रहरीको आधिकारिक वेबसाइटबाट अनलाइन सजिलै गर्न सक्नुहुन्छ। सकेसम्म आफैँ प्रयास गर्नुहोस्। नजानेको खण्डमा मात्र तपाईंको अनुमतिमा हामी यो काम गर्छौँ।",
  passportTitle: "पासपोर्ट: नयाँ वा नवीकरण",
  passportPageIntro:
    "पासपोर्टको अनलाइन फारम भर्ने र मिति बुक गर्ने काममा सहयोग, नयाँ र नवीकरण दुवैका लागि।",
  passportSubtitle:
    "नयाँ कि नवीकरण छान्नुहोस्, चाहिने कागजात हेर्नुहोस्, अनि WhatsApp मा पठाउनुहोस्।",
  passportKind: "तपाईंलाई के चाहियो?",
  passportMessageKind: "प्रकार",
  passportNew: "नयाँ पासपोर्ट",
  passportRenewal: "नवीकरण",
  passportButton: "पासपोर्टका लागि WhatsApp मा पठाउनुहोस्",
  passportMessage:
    "नमस्कार, मलाई पासपोर्टको फारम भर्न र मिति बुक गर्न सहयोग चाहियो।",
  passportSelfHelp:
    "पासपोर्टको फारम भर्ने र मिति बुक गर्ने काम तपाईं आफैँ पासपोर्ट विभागको आधिकारिक वेबसाइटबाट अनलाइन सजिलै गर्न सक्नुहुन्छ। सकेसम्म आफैँ प्रयास गर्नुहोस्। नजानेको खण्डमा मात्र तपाईंको अनुमतिमा हामी यो काम गर्छौँ।",
  ssfPageIntro:
    "SSF को KYC अपडेट र तपाईं र तपाईंको परिवारको सुरक्षाका लागि जान्नैपर्ने कुरा, सजिलो भाषामा।",

  hospitalsTitle: "SSF मा आबद्ध अस्पतालहरू",
  tileHospitalsTitle: "SSF बाट उपचार: आबद्ध अस्पताल खोज्नुहोस्",
  tileHospitalsText: "{count} अस्पताल, ७ वटै प्रदेश। जिल्ला अनुसार, नक्सासहित।",
  hospitalsPageIntro: "सामाजिक सुरक्षा कोषका योगदानकर्ताले उपचार गराउन सक्ने अस्पतालको सूची, प्रदेश र जिल्ला अनुसार।",
  hospitalsLinkTitle: "SSF बाट उपचार गराउन मिल्ने अस्पताल खोज्नुहोस्",
  hospitalsLinkText: "{count} अस्पताल, ७ वटै प्रदेश। आफ्नो जिल्लाको अस्पताल र नक्सा हेर्नुहोस्।",
  hospitalsAll: "सबै",
  hospitalsProvince: "प्रदेश",
  hospitalsDistrict: "जिल्ला",
  hospitalsAllDistricts: "सबै जिल्ला",
  hospitalsSearch: "अस्पताल वा ठाउँको नाम",
  hospitalsSearchPlaceholder: "जस्तै: बिराटनगर, पोखरा, बुटवल",
  hospitalsCount: "{count} वटा अस्पताल",
  hospitalsNone: "यो खोजमा अस्पताल भेटिएन। अर्को नाम वा जिल्ला छान्नुहोस्।",
  hospitalsMap: "नक्सामा हेर्नुहोस्",
  hospitalsSource: "यो सूची सामाजिक सुरक्षा कोषको आधिकारिक वेबसाइटबाट {date} मा लिइएको हो। कोषले सूची बदल्न सक्छ, त्यसैले अस्पताल जानुअघि कोषको सूची वा अस्पतालसँग एकपटक पक्का गर्नुहोस्।",
  hospitalsSourceLink: "कोषको आधिकारिक सूची ↗",
  hospitalsHelp: "उपचार दाबी वा KYC मा अड्किनुभयो? हामीलाई सोध्नुहोस्",
  hospitalsMessage: "नमस्कार, मलाई SSF को उपचार/अस्पतालबारे जानकारी चाहियो।",
  hospitalsNamesNote: "",
};

export type Dictionary = typeof ne;

const en: Dictionary = {
  businessName: "Annapurna Sewa",
  tagline: "Your Trusted Partner for Professional Services",
  headerTagline: "अन्नपूर्ण सेवा · Professional Business Services",
  switchLanguage: "यो पेज नेपालीमा हेर्नुहोस्",
  welcome: "Welcome to Annapurna Sewa",

  notice: "Notice",
  important: "Important",
  show: "Show",
  hide: "Hide",
  open: "Open",
  allNotices: "See all notices",
  noticeStripLabel: "Important notice",
  noticeDetails: "See the process",
  noticeAll: "All notices",
  noticesTitle: "Notices",
  noticesIntro:
    "Notices about labour approvals, tickets and our services. The newest is at the top.",
  noNotices: "There are no notices right now.",
  backHome: "Back to the home page",

  promiseTitle: "First we teach you, so you can do it yourself.",
  promiseText:
    "If you cannot do it on your own, we help for a small service facilitation fee.",
  promiseFees: "See the fees first",

  heroTitle: "Partner of the Baideshik Rojgar App",
  partnerNote:
    "Baideshik Rojgar is a private app run by Sajha Sabal Media. Neither the app nor Annapurna Sewa is a government body.",
  heroSubtitle: "Your Trusted Partner for Professional Services",
  heroPre: "Get expert assistance with ",
  heroService1: "Work Permit Renewal",
  heroMid: " and ",
  heroService2: "Flight Ticket Booking",
  heroPost: ". Fast, reliable service at a minimal service facilitation fee.",
  heroQuestion:
    "Is it time to renew your labour approval? Need help booking a ticket? We are here to help.",

  statCountries: "Countries Served",
  statAppDownloads: "Downloads of our partner app, Baideshik Rojgar",
  statYears: "Years Experience",
  statTikTok: "TikTok followers",

  teamLabel: "Our Team",
  directorLabel: "A message from our director",
  directorRead: "Read the full message",
  bannerNotGovernment: "Annapurna Sewa is a private help service, not a government office.",
  teamTitle: "Meet the people behind Annapurna Sewa",
  teamNote: "Dedicated professionals committed to your success",

  faqTitle: "Frequently Asked Questions",
  faqCategory: "FAQ category",
  faqPermit: "Work Permit Renewal",
  faqFlight: "Flight Tickets",
  faqSsf: "Social Security Fund",
  faqPageIntro: "Common questions and answers about permit renewal, flight tickets and the Social Security Fund. Pick a topic and tap a question.",
  tileFaqTitle: "Got a question? Frequently asked questions",
  tileFaqText: "Short answers on documents, time, fees and the process, all in one place.",
  tileRefundTitle: "Refund policy: when and how much comes back?",
  tileRefundText: "Please read it once before you pay.",
  refundPageTitle: "Refund policy",
  refundPageIntro: "The refund policy of Annapurna Sewa Pvt. Ltd. Tap each part to read it.",

  askTitle: "Ask a question",
  askPageIntro: "Type your question. Matching answers from our questions and service pages show up straight away.",
  askLabel: "Your question",
  askPlaceholder: "For example: how much does permit renewal cost?",
  askPopular: "People often ask:",
  askChip1: "How much does permit renewal cost?",
  askChip2: "Which documents do I need?",
  askChip3: "What does the SSF give me?",
  askChip4: "Can I get a refund?",
  askResults: "{count} matching answers",
  askNone: "No matching answer. Try other words, or ask us directly with the button below.",
  askReadMore: "Open the full page",
  askStillNeed: "Didn't find it, or still have a question?",
  askWhatsApp: "Ask this on WhatsApp",
  askMessage: "Hello, my question: {question}",
  askMessageEmpty: "Hello, I have a question.",
  askNote: "These answers come from our own website, not AI. What you type is not sent or stored anywhere. Please don't type personal details such as your passport number.",
  searchTopicPage: "Service page",
  tileAskTitle: "Ask anything: find the answer instantly",
  tileAskText: "Type your question and see matching answers from our FAQ.",

  footerTagline: "Professional Business Services • Reliable & Trustworthy",
  footerRegistration: "Company registration no.",
  footerOnlineHours: "Online service: 7 days a week",
  footerOfficeHours: "Office: Sunday–Friday, 10 AM – 4 PM",
  footerFollow: "Our official pages:",
  footerWhatsApp: "Contact us on WhatsApp",
  footerResponse: "Quick Response • Professional Service",
  rights: "All rights reserved.",

  whatsAppLabel: "Contact on WhatsApp",
  toastWait: "Please wait a moment and try again",
  toastWhatsApp: "Opening WhatsApp. Press Send there to send your message.",

  calcButton: "Permit Renewal Calculator",
  whatsAppTapHint: "Tap here",
  countryAsk: "🌍 Which country is your permit renewal for?",
  countryHint: "Tap your country to see the documents you need",
  countryTitle: "{country}: main documents for a permit renewal",
  countryPassport: "Passport photo page (at least 6 months of validity left)",
  countryChanged: "If you changed company: the new company's agreement paper",
  countryNewNote: "Going to a different country, or going for the first time? That is a new labour approval, not a renewal.",
  countryNewLink: "See new labour approval →",
  countryFees: "See the fees",
  countrySend: "Send on WhatsApp",
  countryMessage: "Hello, I am in {country}. I need help with my permit renewal.\n\nI will send photos of my documents here.",
  calcTitle: "Work Permit Fee Calculator",
  calcClose: "Close calculator",
  calcBy: "Calculate by",
  calcByGroup: "By age group",
  calcByDate: "By birth date",
  calcGroup: "Choose your age group",
  calcDate: "Birth date",
  calcDateHint: "Use the birth date in your passport.",
  calcYourAge: "Your age: {years} years {months} months",
  calcSame: "Same company",
  calcSameHint: "The company on your last approval",
  calcChanged: "Company changed",
  calcChangedHint: "A different company or a new name",
  calcOutOfRange:
    "This calculator covers ages 18 to under 64. Check the birth date or ask us on WhatsApp.",
  calcWhatsAppMessage:
    "Hello, I am contacting you about the work permit renewal fee.",

  feeTitle: "Total Work Permit Renewal Fee",
  feeIntro: "The full amount you pay, in Nepali rupees.",
  feeAge: "Age",
  payTitle: "Read this before you pay",
  payCheck:
    "First check with us whether you need a renewal or a new labour approval.",
  payStop:
    "If you stop the work yourself after paying, NPR 450 is deducted and the rest is refunded.",
  payGovernment:
    "We cannot refund money already paid into the government system.",
  payPolicy: "See the full refund policy",
  feeIncluded:
    "Everything is included and there is nothing extra to pay. Our fee within it is only NPR {from} (NPR {to} for a company change). The rest goes into the government system, plus an NPR {online} online payment fee.",
  splitTitle: "Where does your money go?",
  splitIntro:
    "The insurance, welfare fund and social security fund go into the government system. Only the rest is our fee.",
  splitInsurance: "Insurance",
  splitWelfare: "Welfare fund",
  splitSocialSecurity: "Social security fund",
  splitGovernment: "Government system",
  splitOurs: "Our fee",
  splitOursLine: "NPR {from}, or NPR {to} for a company change.",
  splitOursParts:
    "Service facilitation fee NPR {facilitation}; the rest is for documentation and counselling.",
  splitOnline: "Online payment fee",
  splitOnlineNote:
    "The charge for paying the government amounts through eSewa (welfare fund and social security fund).",
  splitPartsLine:
    "Facilitation NPR {facilitation} · Documentation and counselling NPR {documentation}",
  splitSameForAll:
    "The welfare fund (NPR {welfare}) and social security fund (NPR {ssf}) are the same at every age. Only the insurance changes with age.",
  splitNote:
    "If the government changes these amounts, we update them here straight away.",
  feeChangedMeaning:
    "“Company changed” means a different company from your last approval, or a change in the company’s name.",

  permitAge: "Your age",
  permitDocs: "Documents needed (send them on WhatsApp)",
  permitCompany: "Company",
  permitTotal: "Total you pay",
  permitTime: "Time needed",
  permitTimeNote:
    "It can take longer if the government system is down or slow.",
  permitEmpty: "Choose your age and company to see the amount and time here.",
  permitError: "First choose both your age and your company.",
  permitMessage: "Hello, I want to renew my labour approval.",
  permitMessageEnd:
    "Please tell me which documents you need and the next step.",
  newApproval: "Need a new labour approval? See the process and documents →",

  bookFrom: "From",
  bookTo: "To",
  bookChoose: "Choose an airport",
  bookOther: "Another airport",
  bookOtherName: "City or airport name",
  bookSwap: "Swap from and to",
  bookDate: "Departure date",
  bookReturnDate: "Return date",
  bookPassengers: "Passengers",
  bookTrip: "Trip type",
  bookOneWay: "One way",
  bookRoundTrip: "Round trip",
  bookNote:
    "We tell you the fare and our service fee before we issue the ticket. We issue it only after you agree.",
  bookFromError: "Choose where you fly from",
  bookToError: "Choose where you fly to",
  bookSameError: "The two airports cannot be the same",
  bookDateError: "Choose today or a later date",
  bookReturnError: "The return date cannot be before the departure date",
  bookMessage: "Hello, I would like the ticket fare for this trip.",
  bookMessageEnd: "Please tell me the fare and your service fee.",
  ssfTitle: "Social Security Fund (SSF)",
  ssfAlertTitle: "Over 3.2 million enrolled, but very few pay regularly",
  ssfAlert:
    "If you do not pay regularly, you can lose treatment, accident and family benefits. Check your contributions and KYC now.",
  ssfFaqTitle: "SSF: questions and answers",
  kycTitle: "SSF KYC update",
  kycSubtitle:
    "Choose your marital status, see the documents you need, then send them on WhatsApp.",
  kycStatus: "Your marital status",
  kycMessageStatus: "Marital status",
  kycMarried: "Married",
  kycUnmarried: "Unmarried",
  kycDocsTitle: "Documents you need",
  kycEmpty: "Choose your marital status to see the list of documents here.",
  kycMatch:
    "Your name, date of birth and parents' names must match your citizenship exactly.",
  kycError: "Please choose your marital status first",
  kycButton: "Send for KYC on WhatsApp",
  kycSendNote: "When WhatsApp opens, send photos of your documents there.",
  kycPrivacy:
    "We delete your documents once the work is done and never share them with anyone.",
  kycMessage: "Hello, I need help updating my Social Security Fund KYC.",
  kycMessageEnd: "I will send photos of my documents here.",

  tilesTitle: "Our services",
  tilesIntro: "Tap the service you need. Each one shows the documents, the fees and a button to message us on WhatsApp.",
  tilesEyebrow: "6 services, one place",
  tilesInfoTitle: "Questions? Ask and read before you pay",
  trustFees: "Fees shown up front",
  trustWhatsApp: "Help on WhatsApp",
  trustTeach: "We also teach you to do it yourself",
  trustRegistered: "Registered company",
  tileOpen: "Open",
  tileShramTitle: "Work permit renewal: what will it cost you?",
  tileShramText:
    "Choose your age and see the fee, time and documents in one tap.",
  tileTicketTitle: "Flight tickets in Nepali rupees, made easy",
  tileTicketText:
    "Choose where you are flying from and to, and ask for the fare.",
  tileSsfTitle: "Done your SSF KYC?",
  tileSsfText: "Without it, your benefits can stop. Do it now.",
  shramPageTitle: "Work permit renewal",
  shramPageIntro:
    "Choose your age and company to see the total fee, the time it takes and the documents you need.",
  ticketPageTitle: "Flight tickets",
  ticketPageIntro:
    "Choose where and when you are flying. We tell you the fare and our service fee before we book.",
  tileNewShramTitle:
    "Going abroad for the first time? The full new labour approval process",
  tileNewShramText:
    "Also for a change of country or after a visit visa. All the documents in one place.",
  newShramTitle: "New labour approval",
  newShramPageIntro:
    "Going abroad for work for the first time, or changing country? Choose your situation to see what to do and which documents you need.",
  newShramSubtitle:
    "Choose your situation, see the documents you need, then send them on WhatsApp.",
  newShramCase: "Your situation",
  newShramMessageCase: "Situation",
  newShramFirst: "First time abroad",
  newShramChanged: "Changing country or back from a visit",
  newShramFirstBefore:
    "First of all: your visa must be attested (with the official stamp) by the Nepali embassy in that country, and the embassy must have emailed the visa details to Nepal's Department of Foreign Employment.",
  newShramChangedBefore:
    "If you went on a visit visa, or are going to a different country from your last labour approval, you need a new labour approval. You must also do the medical and the orientation class.",
  newShramButton: "Send for a new labour approval on WhatsApp",
  newShramMessage: "Hello, I need help with an individual new labour approval.",
  tilePoliceTitle: "Need a police report? With MOFA attestation",
  tilePoliceText:
    "See the documents. You can do it yourself, and we can help if you cannot.",
  tilePassportTitle: "New passport or renewal? Let's book your date",
  tilePassportText: "See the documents you need and send them on WhatsApp.",
  docsEmpty: "Choose an option above to see the list of documents here.",
  docsError: "Please choose an option above first",
  selfHelpLink: "Open the official website",
  policeTitle: "Nepal Police report (Police Clearance)",
  policePageIntro:
    "A Nepal Police clearance report for going abroad or for a visa, with attestation from the Ministry of Foreign Affairs (MOFA).",
  policeSubtitle:
    "Choose your marital status, see the documents you need, then send them on WhatsApp.",
  policeButton: "Send for a police report on WhatsApp",
  policeMessage:
    "Hello, I need help with a Nepal Police clearance report and MOFA attestation.",
  policeSelfHelp:
    "You can easily do this yourself online on the Nepal Police official website. Please try it yourself first. Only if you cannot, and with your permission, will we do it for you.",
  passportTitle: "Passport: new or renewal",
  passportPageIntro:
    "Help filling in the online passport form and booking your date, for a new passport or a renewal.",
  passportSubtitle:
    "Choose new or renewal, see the documents you need, then send them on WhatsApp.",
  passportKind: "What do you need?",
  passportMessageKind: "Type",
  passportNew: "New passport",
  passportRenewal: "Renewal",
  passportButton: "Send for a passport on WhatsApp",
  passportMessage:
    "Hello, I need help filling in the passport form and booking a date.",
  passportSelfHelp:
    "You can easily fill in the passport form and book your date yourself on the Department of Passports official website. Please try it yourself first. Only if you cannot, and with your permission, will we do it for you.",
  ssfPageIntro:
    "Your SSF KYC update, and what you need to know to protect yourself and your family, in plain words.",

  hospitalsTitle: "SSF-affiliated hospitals",
  tileHospitalsTitle: "Treatment with SSF: find an affiliated hospital",
  tileHospitalsText: "{count} hospitals in all 7 provinces, by district, with maps.",
  hospitalsPageIntro: "Hospitals where Social Security Fund contributors can get treatment, by province and district.",
  hospitalsLinkTitle: "Find hospitals that treat SSF members",
  hospitalsLinkText: "{count} hospitals in all 7 provinces. See the ones in your district, with a map.",
  hospitalsAll: "All",
  hospitalsProvince: "Province",
  hospitalsDistrict: "District",
  hospitalsAllDistricts: "All districts",
  hospitalsSearch: "Hospital or place name",
  hospitalsSearchPlaceholder: "In Nepali, e.g. बिराटनगर, पोखरा",
  hospitalsCount: "{count} hospitals",
  hospitalsNone: "No hospital matches this search. Try another name or district.",
  hospitalsMap: "View on map",
  hospitalsSource: "This list was taken from the Social Security Fund's official website on {date}. The Fund can change it, so please check the Fund's list or call the hospital before you go.",
  hospitalsSourceLink: "The Fund's official list ↗",
  hospitalsHelp: "Stuck with a treatment claim or KYC? Ask us",
  hospitalsMessage: "Hello, I need information about SSF treatment and hospitals.",
  hospitalsNamesNote: "Hospital, district and place names are shown in Nepali, as the Fund lists them.",
};

const DICTIONARIES: Localized<Dictionary> = { ne, en };

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}

/** Replaces `{name}` placeholders. Unknown names are left as they are. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    String(values[key] ?? match),
  );
}
