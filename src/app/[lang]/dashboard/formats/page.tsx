import { PageHeader } from "@/components/dashboard/page-header";
import { FormatsGallery } from "@/components/formats/formats-gallery";
import { FormatsLead } from "@/components/formats/formats-lead";
import { OttoNote } from "@/components/mascot/otto-note";
import { getMessages, MessagesFor } from "@/i18n/server";
import { PAGE_NAMESPACES } from "../namespaces";
import { pageTitle } from "../page-title";

export const generateMetadata = () => pageTitle("formats");

export default async function FormatsPage() {
  const { pages } = await getMessages("dashboard");
  return (
    <MessagesFor namespaces={PAGE_NAMESPACES.formats}>
      <div className="flex flex-col gap-8">
        <PageHeader title={pages.formats}>
          <FormatsLead />
          <OttoNote live={false} message={pages.formatsTip} className="mt-5" />
        </PageHeader>
        <FormatsGallery />
      </div>
    </MessagesFor>
  );
}
