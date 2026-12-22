import { CheckCircle2, MessageCircle } from "lucide-react";
import { CopyButton } from "@/components/shared/CopyButton";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { OFFICIAL_WHATSAPP } from "@/data/contacts";
import { ACADEMIC_YEAR, REQUIREMENTS, type RequirementItem } from "@/data/ppdb";
import { waLink } from "@/lib/links";

interface RequirementsChecklistProps {
  requirements?: RequirementItem[];
  academicYear?: string;
  officialWaNumber?: string;
}

export function RequirementsChecklist({
  requirements = REQUIREMENTS,
  academicYear = ACADEMIC_YEAR,
  officialWaNumber = OFFICIAL_WHATSAPP.waNumber,
}: RequirementsChecklistProps) {
  const documentItems = requirements.filter((r) => r.category === "dokumen");
  const portalItems = requirements.filter((r) => r.category === "portal");

  const checklistText = [
    `Checklist Syarat PSB Tebuireng 4 Al-Ishlah ${academicYear}:`,
    ...requirements.map(
      (item, idx) =>
        `${idx + 1}. [ ] ${item.label}${item.detail ? ` (${item.detail})` : ""}`,
    ),
  ].join("\n");

  const waShareMessage = `Assalamu'alaikum, berikut checklist syarat PSB Tebuireng 4 Al-Ishlah ${academicYear} yang sedang saya siapkan:\n\n${requirements.map(
    (item) => `- ${item.label}`,
  ).join("\n")}`;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <Card className="space-y-4">
          <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
            Berkas Fisik (Fotokopi 1 Lembar)
          </h3>
          <ul className="space-y-3">
            {documentItems.map((item) => (
              <li key={item.label} className="flex items-start gap-3 text-base text-ink">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-4">
          <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
            Kelengkapan Pendaftaran Online
          </h3>
          <ul className="space-y-3">
            {portalItems.map((item) => (
              <li key={item.label} className="flex items-start gap-3 text-base text-ink">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <p>{item.label}</p>
                  {item.detail && (
                    <p className="text-sm text-muted">{item.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <CopyButton
          textToCopy={checklistText}
          label="Salin Checklist Berkas"
          copiedLabel="Checklist Tersalin!"
          size="md"
        />
        <ButtonLink
          href={waLink(waShareMessage, officialWaNumber)}
          external
          variant="whatsapp"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Kirim Checklist ke WhatsApp</span>
        </ButtonLink>
      </div>
    </div>
  );
}
