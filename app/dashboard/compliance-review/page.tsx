import { FileSearch, ShieldAlert } from "lucide-react";
import { AdminTable, AuditTimeline, RiskBadge } from "@/components/platform-components";
import { T } from "@/components/preferences-provider";
import { PageHeader } from "@/components/section-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { complianceCases } from "@/lib/mock-data";

export default function ComplianceReviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Compliance Review"
        title="Compliance Review Status"
        description="Open compliance cases linked to deposits, AML screening, and isolated wallet flows."
        action={<Button><FileSearch className="h-4 w-4" /> <T k="View deposit addresses" /></Button>}
      />

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader><CardTitle>Compliance case queue</CardTitle></CardHeader>
          <CardContent>
            <AdminTable
              columns={["Compliance Case ID", "Deposit", "Account Name", "Type", "Risk Level", "Status", "Reviewer", "SLA", "Action"]}
              rows={complianceCases.map((item) => [
                item.caseId,
                item.depositId,
                item.account,
                item.type,
                <RiskBadge key={`${item.caseId}-risk`} level={item.risk} />,
                <StatusBadge key={`${item.caseId}-status`} value={item.status} />,
                item.reviewer,
                item.sla,
                <Button key={`${item.caseId}-action`} size="sm" variant="secondary">Review</Button>
              ])}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Wallet Risk Isolation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-5 rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-4">
              <ShieldAlert className="mb-3 h-6 w-6 text-gold-300" />
              <p className="text-sm leading-6 text-slateText-secondary">
                <T k="Main wallet accepts cleared funds only. Isolation wallet protects merchant balance from high-risk deposits." />
              </p>
            </div>
            <AuditTimeline events={["Order created", "Velocity rule triggered", "Analyst review opened", "Payout blocked"]} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
