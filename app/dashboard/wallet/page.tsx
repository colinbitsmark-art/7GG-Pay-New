import { ArrowDownToLine, ArrowUpFromLine, Bitcoin, Building2, ShieldAlert, Wallet } from "lucide-react";
import { T } from "@/components/preferences-provider";
import { PageHeader } from "@/components/section-shell";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cryptoWallets, deposits, fiatWallets, walletTransactions } from "@/lib/mock-data";

function WalletCard({
  asset,
  name,
  balance,
  usd,
  meta,
  type
}: {
  asset: string;
  name: string;
  balance: string;
  usd: string;
  meta: string;
  type: "fiat" | "crypto";
}) {
  const Icon = type === "fiat" ? Building2 : Bitcoin;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold">{asset}</p>
            <p className="text-sm text-slateText-secondary">{name}</p>
          </div>
        </div>
        <span className="rounded-full border border-[color:var(--border-muted)] px-2.5 py-1 text-xs text-slateText-secondary">
          {meta}
        </span>
      </div>
      <p className="mt-6 text-2xl font-semibold tracking-tight">{balance}</p>
      <p className="mt-1 text-sm text-slateText-secondary">{usd} <T k="USD equivalent" /></p>
      <div className="mt-5 flex gap-2">
        <Button size="sm" className="flex-1"><ArrowDownToLine className="h-3.5 w-3.5" />Deposit</Button>
        <Button size="sm" variant="secondary" className="flex-1"><ArrowUpFromLine className="h-3.5 w-3.5" />Withdraw</Button>
      </div>
    </Card>
  );
}

export default function WalletPage() {
  return (
    <>
      <PageHeader
        eyebrow="Treasury"
        title="Wallet"
        description="Fiat and crypto wallet balances with mock transaction history and operational actions."
        action={<Button><Wallet className="h-4 w-4" /> Add wallet</Button>}
      />

      <Card className="mb-6">
        <CardHeader><CardTitle>Mock wallet routing logic</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-5">
            <Wallet className="mb-4 h-6 w-6 text-emerald-400" />
            <p className="font-semibold"><T k="Main Wallet" /></p>
            <p className="mt-2 text-sm leading-6 text-slateText-secondary">
              <T k="Low risk deposits are swept into the main wallet and credited automatically." />
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {deposits.filter((deposit) => deposit.destinationWallet === "Main Wallet").map((deposit) => (
                <StatusBadge key={deposit.id} value={deposit.walletStatus} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-5">
            <ShieldAlert className="mb-4 h-6 w-6 text-amber-400" />
            <p className="font-semibold"><T k="Isolation Wallet" /></p>
            <p className="mt-2 text-sm leading-6 text-slateText-secondary">
              <T k="High risk deposits remain isolated until compliance review clears them." />
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {deposits.filter((deposit) => deposit.destinationWallet === "Isolation Wallet").map((deposit) => (
                <StatusBadge key={deposit.id} value={deposit.walletStatus} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-300"><T k="Fiat wallets" /></h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {fiatWallets.map((wallet) => (
            <WalletCard key={wallet.asset} {...wallet} meta={wallet.trend} type="fiat" />
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-300"><T k="Crypto wallets" /></h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cryptoWallets.map((wallet) => (
            <WalletCard key={wallet.asset} {...wallet} meta={wallet.network} type="crypto" />
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Wallet transaction table</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>TXID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {walletTransactions.map((tx) => (
                <TableRow key={tx.txid}>
                  <TableCell className="font-medium">{tx.asset}</TableCell>
                  <TableCell>{tx.txid}</TableCell>
                  <TableCell>{tx.amount}</TableCell>
                  <TableCell><StatusBadge value={tx.status} /></TableCell>
                  <TableCell className="text-slateText-secondary">{tx.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
