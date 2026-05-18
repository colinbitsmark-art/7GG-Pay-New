import { Copy, ShieldCheck, WalletCards } from "lucide-react";
import { T } from "@/components/preferences-provider";
import { PageHeader } from "@/components/section-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userWalletAddresses } from "@/lib/mock-data";

export default function DepositAddressesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Treasury"
        title="Deposit Address Page"
        description="Dedicated user deposit addresses for fiat-crypto gateway flows. Mock addresses only, no live chain connectivity."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <WalletCards className="mb-4 h-6 w-6 text-gold-300" />
          <p className="text-sm text-slateText-secondary"><T k="Dedicated address" /></p>
          <p className="mt-2 text-2xl font-semibold">{userWalletAddresses.length}</p>
        </Card>
        <Card className="p-5">
          <ShieldCheck className="mb-4 h-6 w-6 text-emerald-400" />
          <p className="text-sm text-slateText-secondary"><T k="Main Wallet" /></p>
          <p className="mt-2 text-2xl font-semibold">2</p>
        </Card>
        <Card className="p-5">
          <ShieldCheck className="mb-4 h-6 w-6 text-amber-400" />
          <p className="text-sm text-slateText-secondary"><T k="Isolation Wallet" /></p>
          <p className="mt-2 text-2xl font-semibold">1</p>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle>Deposit Addresses</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead>Network</TableHead>
                <TableHead>Dedicated Deposit Address</TableHead>
                <TableHead>Wallet Type</TableHead>
                <TableHead>Destination Wallet</TableHead>
                <TableHead>Risk Policy</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userWalletAddresses.map((address) => (
                <TableRow key={address.id}>
                  <TableCell className="font-medium">{address.id}</TableCell>
                  <TableCell>{address.asset}</TableCell>
                  <TableCell>{address.network}</TableCell>
                  <TableCell>
                    <div className="flex min-w-64 items-center gap-2 font-mono text-xs text-slateText-secondary">
                      <span>{address.address}</span>
                      <Button size="icon" variant="secondary" aria-label="Copy">
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>{address.walletType}</TableCell>
                  <TableCell>{address.destinationWallet}</TableCell>
                  <TableCell>{address.riskPolicy}</TableCell>
                  <TableCell><StatusBadge value={address.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
