import type { Localized } from "./i18n";

/**
 * The official website of the Nepali embassy or mission that looks after each destination
 * that has no entry in EMBASSIES (lib/embassies.ts keeps its own, fuller entries untouched).
 *
 * Sources, checked 2026-12-17:
 * - Who covers which country: https://mofa.gov.np/pages/concurrent-accreditation-20/
 * - Each mission's website: https://mofa.gov.np/pages/diplomatic-missions-25/
 *   (Vienna's listed address vie.nepalmission.gov.np opens at.nepalembassy.gov.np.)
 * - The Copenhagen and Pretoria sites announce that their services have closed, and the
 *   accreditation list puts Denmark under Berlin and South Africa under Cairo, so those are used.
 * - Macau: the Hong Kong consulate's own site publishes passport lists "Macao and Hong Kong".
 * Destinations found in neither list are left out on purpose, never guessed:
 * Kosovo, Central African Republic, Comoros, Republic of the Congo, Cayman Islands, Bermuda,
 * British Virgin Islands, Turks and Caicos, Cook Islands.
 */
export interface MissionSite {
  name: Localized;
  url: string;
}

const m = (ne: string, en: string, url: string): MissionSite => ({ name: { ne, en }, url });

const CANBERRA = m("नेपाली राजदूतावास, क्यानबेरा", "Embassy of Nepal, Canberra", "https://au.nepalembassy.gov.np/");
const DHAKA = m("नेपाली राजदूतावास, ढाका", "Embassy of Nepal, Dhaka", "https://bd.nepalembassy.gov.np/");
const BRUSSELS = m("नेपाली राजदूतावास, ब्रसेल्स", "Embassy of Nepal, Brussels", "https://be.nepalembassy.gov.np/");
const BRASILIA = m("नेपाली राजदूतावास, ब्रासिलिया", "Embassy of Nepal, Brasilia", "https://br.nepalembassy.gov.np/");
const OTTAWA = m("नेपाली राजदूतावास, ओटावा", "Embassy of Nepal, Ottawa", "https://ca.nepalembassy.gov.np/");
const BEIJING = m("नेपाली राजदूतावास, बेइजिङ", "Embassy of Nepal, Beijing", "https://cn.nepalembassy.gov.np/");
const CAIRO = m("नेपाली राजदूतावास, काइरो", "Embassy of Nepal, Cairo", "https://eg.nepalembassy.gov.np/");
const PARIS = m("नेपाली राजदूतावास, पेरिस", "Embassy of Nepal, Paris", "https://fr.nepalembassy.gov.np/");
const BERLIN = m("नेपाली राजदूतावास, बर्लिन", "Embassy of Nepal, Berlin", "https://de.nepalembassy.gov.np/");
const NEW_DELHI = m("नेपाली राजदूतावास, नयाँ दिल्ली", "Embassy of Nepal, New Delhi", "https://in.nepalembassy.gov.np/");
const KUWAIT = m("नेपाली राजदूतावास, कुवेत", "Embassy of Nepal, Kuwait City", "https://kw.nepalembassy.gov.np/");
const KUALA_LUMPUR = m("नेपाली राजदूतावास, क्वालालम्पुर", "Embassy of Nepal, Kuala Lumpur", "https://my.nepalembassy.gov.np/");
const ISLAMABAD = m("नेपाली राजदूतावास, इस्लामाबाद", "Embassy of Nepal, Islamabad", "https://pk.nepalembassy.gov.np/");
const MOSCOW = m("नेपाली राजदूतावास, मस्को", "Embassy of Nepal, Moscow", "https://ru.nepalembassy.gov.np/");
const RIYADH = m("नेपाली राजदूतावास, रियाद", "Embassy of Nepal, Riyadh", "https://sa.nepalembassy.gov.np/");
const MADRID = m("नेपाली राजदूतावास, मड्रिड", "Embassy of Nepal, Madrid", "https://sp.nepalembassy.gov.np/");
const COLOMBO = m("नेपाली राजदूतावास, कोलम्बो", "Embassy of Nepal, Colombo", "https://lk.nepalembassy.gov.np/");
const BANGKOK = m("नेपाली राजदूतावास, बैंकक", "Embassy of Nepal, Bangkok", "https://th.nepalembassy.gov.np/");
const LONDON = m("नेपाली राजदूतावास, लन्डन", "Embassy of Nepal, London", "https://uk.nepalembassy.gov.np/");
const WASHINGTON = m("नेपाली राजदूतावास, वासिङ्टन डीसी", "Embassy of Nepal, Washington DC", "https://us.nepalembassy.gov.np/");
const GENEVA = m("नेपाली नियोग, जेनेभा", "Permanent Mission of Nepal, Geneva", "https://gva.nepalmission.gov.np/");
const VIENNA = m("नेपाली राजदूतावास, भियना", "Embassy of Nepal, Vienna", "https://at.nepalembassy.gov.np/");
const HONG_KONG = m("नेपाली महावाणिज्य दूतावास, हङकङ", "Consulate General of Nepal, Hong Kong", "https://hkg.nepalconsulate.gov.np/");

export const MISSION_WEBSITES: Record<string, MissionSite> = {
  // Asia
  jo: CAIRO, mo: HONG_KONG, bn: KUALA_LUMPUR, lk: COLOMBO, iq: KUWAIT, sg: BANGKOK, cn: BEIJING,
  mn: BEIJING, lb: CAIRO, th: BANGKOK, am: MOSCOW, kz: MOSCOW, az: MOSCOW, tj: ISLAMABAD,
  vn: BANGKOK, id: KUALA_LUMPUR, ph: KUALA_LUMPUR, bd: DHAKA, la: BANGKOK, hk: HONG_KONG,
  kh: BANGKOK, af: NEW_DELHI,
  // Europe
  hr: VIENNA, at: VIENNA, gb: LONDON, mk: VIENNA, ie: LONDON, ru: MOSCOW, by: MOSCOW, nl: BRUSSELS,
  fr: PARIS, cz: BERLIN, hu: VIENNA, es: MADRID, it: GENEVA, fi: BERLIN, dk: BERLIN, lt: BERLIN,
  lv: BERLIN, be: BRUSSELS, al: VIENNA, ee: BERLIN, ch: GENEVA, sk: VIENNA, ba: VIENNA, de: BERLIN,
  se: BERLIN, bg: BERLIN, si: VIENNA, gr: VIENNA,
  // Africa
  dz: CAIRO, eg: CAIRO, ug: CAIRO, tz: CAIRO, so: RIYADH, zm: CAIRO, sl: CAIRO, ma: CAIRO, ke: CAIRO,
  ng: CAIRO, mz: CAIRO, dj: RIYADH, za: CAIRO, rw: CAIRO, gh: CAIRO, er: RIYADH, mg: COLOMBO,
  mw: CAIRO, tn: CAIRO, bi: CAIRO, ci: CAIRO, ga: CAIRO, bf: CAIRO, ao: CAIRO,
  // Americas
  us: WASHINGTON, ca: OTTAWA, cl: BRASILIA, bb: BRASILIA, bs: WASHINGTON,
  // Oceania
  au: CANBERRA, pg: CANBERRA, fj: CANBERRA, pw: CANBERRA,
};
