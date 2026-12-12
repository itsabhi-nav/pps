import InitiativeTabs from "@/components/InitiativeTabs";
import SectionHead from "@/components/SectionHead";
import type { Dict } from "@/i18n";

export default function InitiativesSection({ d }: { d: Dict }) {
  const n = d.initiatives;
  return (
    <div className="bg-ivory text-ink">
      <SectionHead id="initiatives" eyebrow={d.nav.initiatives} title={n.title} lead={n.lead} />
      <InitiativeTabs items={n.items} labels={n} />
    </div>
  );
}
