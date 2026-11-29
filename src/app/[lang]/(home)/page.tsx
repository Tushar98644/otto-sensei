import type { Metadata } from "next";
import { HomeUpload } from "@/app/[lang]/(marketing)/_components/home-upload";
import { ChromeBand } from "@/app/[lang]/(marketing)/_components/home-v2/chrome-band";
import { Closing } from "@/app/[lang]/(marketing)/_components/home-v2/closing";
import { DaySection } from "@/app/[lang]/(marketing)/_components/home-v2/day";
import { Features } from "@/app/[lang]/(marketing)/_components/home-v2/features";
import { HomeHero } from "@/app/[lang]/(marketing)/_components/home-v2/hero";
import { MoreTools } from "@/app/[lang]/(marketing)/_components/home-v2/more-tools";
import { HomePricing } from "@/app/[lang]/(marketing)/_components/home-v2/pricing";
import { ProofStrip } from "@/app/[lang]/(marketing)/_components/home-v2/proof-strip";
import { WhyOtto } from "@/app/[lang]/(marketing)/_components/home-v2/why-otto";
import { homeJsonLdLocale } from "@/app/[lang]/(marketing)/_components/website-json-ld";
import { JsonLd } from "@/components/site/json-ld";
import { TITLE_SUFFIX } from "@/components/site/page-metadata";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getLocale, getMessages } from "@/i18n/server";
import { TrackView } from "@/lib/analytics/track-view";
import { billingOffer } from "@/lib/billing/intervals";
import { appUrl } from "@/lib/env";
import { softwareJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { HOME_PAGE } from "@/lib/seo-pages/pages";

const PATH = HOME_PAGE.path;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("home");
  return localizedMetadata({
    title: `${meta.title}${TITLE_SUFFIX}`,
    description: meta.description,
    path: PATH,
    absoluteTitle: true,
  });
}

export const revalidate = 86400;

export default async function HomePage() {
  await requirePublished(PATH);
  const [t, common, locale, href] = await Promise.all([
    getMessages("home"),
    getMessages("common"),
    getLocale(),
    getLocalize(),
  ]);
  const page = homeJsonLdLocale(locale, common.brand.description, href);
  return (
    <>
      {/* c4 shows no questions and answers, so the home page marks up none. */}
      <JsonLd data={websiteJsonLd(appUrl(), page)} />
      <JsonLd data={softwareJsonLd(billingOffer(), appUrl(), page)} />
      <TrackView event="landing_viewed" />
      <HomeUpload
        copy={{ opening: t.upload.opening, oneFile: t.upload.oneFile, problems: t.upload.problems }}
      />
      <HomeHero />
      <ProofStrip />
      <WhyOtto />
      <Features />
      <ChromeBand />
      <MoreTools />
      <DaySection />
      <HomePricing />
      <Closing />
    </>
  );
}
