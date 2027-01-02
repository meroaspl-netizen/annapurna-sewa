import type { Guide } from "./guides";

const CUSTOMS = "https://customs.gov.np";
const SSF = "https://ssf.gov.np";
const BOARD = "https://feb.gov.np";

/**
 * Coming home from work abroad (owner, 2027-01-02). Customs: Nepal Gazette notice of Jestha 15, 2083, and the department's own FAQ
 * (the gold limits; that page has no date). SSF: the fund's FAQ for foreign workers. Loans and the SSF withdrawal papers are left out:
 * no current official text was found. The scholarship closes at the end of Falgun 2083 (about 14 March 2027): change section 3 then.
 */
export const RETURNING_GUIDE: Guide = {
  alert: {
    title: { ne: "निर्णय सरकारी कार्यालयको हो", en: "The government offices decide" },
    text: {
      ne: "भन्सार छुट भन्सार कार्यालयले, SSF को रकम कोषले र छात्रवृत्ति बोर्डले दिन्छ।",
      en: "Customs decides on duty-free goods, the fund pays SSF money, and the board gives the scholarship.",
    },
  },
  contactsTitle: { ne: "सरकारी सम्पर्क", en: "Government contacts" },
  contacts: [
    { label: { ne: "सामाजिक सुरक्षा कोष (निःशुल्क)", en: "Social Security Fund (toll-free)" }, value: "1116", href: "tel:1116" },
    { label: { ne: "कोषको WhatsApp Number (विदेशबाट)", en: "The fund's WhatsApp number (from abroad)" }, value: "+977-9851351754", href: "https://wa.me/9779851351754" },
    { label: { ne: "वैदेशिक रोजगार बोर्ड (निःशुल्क)", en: "Foreign Employment Board (toll-free)" }, value: "1141", href: "tel:1141" },
    { label: { ne: "बोर्डको कार्यालय, बबरमहल", en: "Board office, Babarmahal" }, value: "01-5320311", href: "tel:+97715320311" },
  ],
  sections: [
    {
      title: { ne: "१. के सामान ल्याउन पाइन्छ?", en: "1. What can I bring home?" },
      points: [
        { ne: "आफूले चलाएको मोबाइल, घडी, क्यामेरा र ल्यापटप वा ट्याब्लेट: १/१ थान, महसुल लाग्दैन।", en: "Your own used phone, watch, camera and laptop or tablet: one each, duty-free." },
        { ne: "थप १ नयाँ मोबाइल: श्रम स्वीकृति लिई लगातार ६ महिना काम गरेकोलाई महसुल लाग्दैन।", en: "One extra new phone: duty-free if you had labour approval and worked at least 6 months without a break." },
        { ne: "६५ इन्चसम्मको १ TV: श्रम स्वीकृति लिई लगातार १२ महिना काम गरेकोलाई, एक पटक मात्र।", en: "One TV up to 65 inches: if you had labour approval and worked at least 12 months without a break. Once only." },
        { ne: "सुनको गहना: पुरुषलाई २५ ग्राम, महिलालाई ५० ग्रामसम्म महसुल लाग्दैन।", en: "Gold jewellery: duty-free up to 25 g for men and 50 g for women." },
        { ne: "काँचो सुन: १०० ग्रामसम्म, महसुल तिरेर मात्र।", en: "Raw gold: up to 100 g, and only after paying duty." },
        { ne: "खानेकुरा ७ किलो र मदिरा १ लिटरको १ बोतलसम्म महसुल लाग्दैन।", en: "Food up to 7 kg and one bottle of alcohol up to 1 litre: duty-free." },
        { ne: "महसुल लाग्ने अरू घरायसी सामानमा छुट: ६ महिनाभन्दा बढी बसे रु १५,००० सम्म, १ वर्षभन्दा बढी बसे रु २५,००० सम्म।", en: "Other household goods that carry duty: the first Rs 15,000 is free after more than 6 months abroad, Rs 25,000 after more than a year." },
      ],
      links: [
        { label: { ne: "भन्सार विभागको सूचना हेर्नुहोस्", en: "See the customs department's notice" }, url: `${CUSTOMS}/content/140/information-of-private-use-goods-that-passengers/`, main: true },
        { label: { ne: "सुनको नियम (भन्सार विभाग)", en: "Gold rules (customs department)" }, url: `${CUSTOMS}/faq/` },
      ],
      note: {
        ne: "सुनको सीमा बदलिन सक्छ। ल्याउनुअघि भन्सार विभागको पेज फेरि हेर्नुहोस्।",
        en: "Gold limits can change. Check the customs department's page again before you bring any.",
      },
    },
    {
      title: { ne: "२. SSF को पैसा कसरी पाइन्छ?", en: "2. How do I get my SSF money?" },
      points: [
        { ne: "अवकाश बचत (तोकिएभन्दा थप जम्मा गरेको रकम): नेपाल फर्केपछि ब्याज र प्रतिफलसहित सबै निकाल्न मिल्छ।", en: "Retirement savings (what you paid above the required amount): you can take it all out, with interest and returns, after you come home." },
        { ne: "वृद्धावस्था योजनाको रकम (१३.८५%): ६० वर्षपछि मासिक Pension का रूपमा पाइन्छ।", en: "Old-age scheme (13.85%): paid as a monthly pension after age 60." },
        { ne: "नेपालमै काम वा व्यवसाय सुरु गरे त्यही खाता निरन्तर चलाउन मिल्छ।", en: "If you start a job or business in Nepal, you can carry on with the same account." },
        { ne: "१२ महिना योगदान गरेपछि अवकाश बचतको ८०% सम्म सापटी लिन मिल्छ।", en: "After 12 months of payments you can borrow up to 80% of your retirement savings." },
        { ne: "रकम निकाल्न चाहिने Document पहिले कोषमा सोध्नुहोस्: 1116", en: "Ask the fund first which documents you need to take money out: 1116" },
      ],
      links: [
        { label: { ne: "कोषलाई निःशुल्क Phone गर्नुहोस्: 1116", en: "Call the fund toll-free: 1116" }, url: "tel:1116", main: true },
        { label: { ne: "कोषको प्रश्नोत्तर", en: "The fund's questions and answers" }, url: `${SSF}/pages/foreign-employment-faq` },
      ],
    },
    {
      title: { ne: "३. बोर्डको छात्रवृत्ति र तालिम", en: "3. Board scholarships and training" },
      points: [
        { ne: "छात्रवृत्ति कसलाई: वैदेशिक रोजगारीमा मृत्यु, अंगभंग वा बिरामी भई बोर्डबाट १००% आर्थिक सहायता पाएका श्रमिकका १८ वर्षमुनिका सन्तान।", en: "Scholarship: for children under 18 of workers who died, were maimed or fell ill in foreign employment and got 100% financial aid from the board." },
        { ne: "रकम (वार्षिक): आधारभूत तह रु १२,०००, माध्यमिक तह रु १६,०००।", en: "Amount a year: Rs 12,000 at basic level, Rs 16,000 at secondary level." },
        { ne: "म्याद: २०८३ फागुन मसान्तसम्म। आफ्नो स्थानीय तहको रोजगार सेवा केन्द्रमा निवेदन दिनुहोस्।", en: "Deadline: the end of Falgun 2083 (mid-March 2027). Apply at your local government's employment service centre." },
        { ne: "सीप तालिम: फर्किएका श्रमिकका लागि बोर्डले २०८३ असोजमा विवरण मागेको थियो, त्यो म्याद सकियो। नयाँ सूचना बोर्डको पेजमा हेर्नुहोस्।", en: "Skills training: the board asked returned workers for their details in Asoj 2083 and that deadline has passed. Watch the board's page for a new notice." },
      ],
      links: [
        { label: { ne: "छात्रवृत्तिको सूचना हेर्नुहोस्", en: "See the scholarship notice" }, url: `${BOARD}/detail/387/suchana`, main: true },
        { label: { ne: "छात्रवृत्तिका Document", en: "Scholarship documents" }, url: "/bima-dabi" },
        { label: { ne: "बोर्डका नयाँ सूचना", en: "The board's latest notices" }, url: `${BOARD}/media` },
      ],
    },
    {
      title: { ne: "४. उड्नुअघि के जाँच्ने?", en: "4. What to check before you fly" },
      points: [
        { ne: "श्रम स्वीकृति र Passport साथमा राख्नुहोस्। मोबाइल र TV को छुट श्रम स्वीकृति लिएर गएकालाई मात्र हो।", en: "Carry your labour approval and passport. The phone and TV allowances are only for people who went with labour approval." },
        { ne: "मोबाइल, TV र सुनको बिल साथमा राख्नुहोस्।", en: "Keep the bills for your phone, TV and gold with you." },
        { ne: "५,००० अमेरिकी डलरभन्दा बढी विदेशी मुद्रा भए भन्सारमा घोषणा गर्नुहोस्।", en: "Declare foreign currency worth more than US$5,000 at customs." },
        { ne: "महसुल लाग्ने सामान लुकाउनुहुँदैन। घोषणा नगरी लुकाएको सामान जफत हुन्छ।", en: "Do not hide goods that carry duty. Goods hidden and not declared are seized." },
        { ne: "अर्काको सामान नबोक्नुहोस्। आफूले ल्याएको सामान अर्काको नाममा छुटाउन पाइँदैन।", en: "Do not carry other people's goods. What you bring cannot be cleared in someone else's name." },
        { ne: "फेरि विदेश जाने भए श्रम स्वीकृतिको म्याद हेर्नुहोस्।", en: "If you are going back abroad, check when your labour approval ends." },
      ],
      links: [{ label: { ne: "श्रमको म्याद जाँच्नुहोस्", en: "Check your labour approval" }, url: "/shram-janch" }],
    },
  ],
  sources: [
    `${CUSTOMS}/content/140/information-of-private-use-goods-that-passengers/`,
    `${CUSTOMS}/faq/`,
    `${SSF}/pages/foreign-employment-faq`,
    `${BOARD}/detail/387/suchana`,
    `${BOARD}/detail/384/suchana`,
  ],
  checked: "2027-01-02",
  help: {
    title: { ne: "SSF मा सहयोग चाहियो?", en: "Need help with SSF?" },
    points: [
      { ne: "SSF को KYC र विवरण मिलाउन हामी सहजीकरण गर्छौँ।", en: "We help you with SSF KYC and correcting your details." },
      { ne: "भन्सार छुट र बोर्डको सहायता सरकारी कार्यालयले नै दिन्छ। हामी जानकारी मात्र दिन्छौँ।", en: "Customs allowances and board support come from the government offices. We only give information." },
      { ne: "OTP र Password कसैलाई नदिनुहोस्, हामीलाई पनि होइन।", en: "Never give anyone your OTP or password, not even us." },
    ],
    message: { ne: "नमस्कार, म विदेशबाट घर फर्कँदै छु। मलाई SSF को बारेमा सहयोग चाहियो।", en: "Hello, I am returning home from abroad. I need help with SSF." },
  },
};
