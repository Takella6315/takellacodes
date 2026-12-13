import { researchItems, publicationGroups } from "@/content/research";
import ResearchList from "@/components/ResearchList";
import PublicationList from "@/components/PublicationList";

export const metadata = {
  title: "Research",
  description:
    "Publications and research in AI security, architectural backdoors, elastic ML systems, and robot learning — including work published at ACM CCS and submissions to NDSS, OSDI, RSS, AAAI, and IEEE S&P.",
};

export default function ResearchPage() {
  return (
    <main className="min-h-[calc(100vh-120px)]">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-2xl font-semibold text-foreground mb-10">publications</h1>
        <PublicationList groups={publicationGroups} />

        <h1 className="text-2xl font-semibold text-foreground mt-16 mb-10">research</h1>
        <ResearchList items={researchItems} />
      </div>
    </main>
  );
}
