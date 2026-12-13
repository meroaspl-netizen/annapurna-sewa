import { getDictionary, type Lang } from "@/lib/i18n";
import { getHospitals, getProvinces, SSF_HOSPITALS } from "@/lib/ssf-hospitals";
import { HospitalFinder } from "@/components/ssf/HospitalFinder";
import { ServicePage } from "./ServicePage";

export function SsfHospitalsPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="ssfHospitals" title={t.hospitalsTitle} intro={t.hospitalsPageIntro}>
      <HospitalFinder
        hospitals={getHospitals()}
        provinces={getProvinces(lang)}
        source={SSF_HOSPITALS.source}
        fetched={SSF_HOSPITALS.fetched}
      />
    </ServicePage>
  );
}
