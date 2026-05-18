"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Code2,
  Globe2,
  Mail,
  Network,
  ShieldCheck,
  TerminalSquare,
  UserRound,
  Users,
  Webhook
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  FeatureCard,
  FileUploadCard,
  HeroVisual,
  LanguageThemeControls,
  Logo,
  PricingCard,
  PublicShell,
  Stepper,
  productModules
} from "@/components/platform-components";
import { usePreferences } from "@/components/preferences-provider";

const useCases = [
  ["Cross-border E-commerce", "Accept and settle global commerce payments across fiat and stablecoin rails.", Globe2],
  ["Trading Companies", "Operate supplier payouts, collections, and FX flows with treasury-grade controls.", Building2],
  ["Web3 Businesses", "Present crypto-fiat operating flows without connecting real wallets or chains.", Network],
  ["OTC / Digital Asset Businesses", "Mock review-ready flows for OTC settlement, payout controls, and reporting.", ShieldCheck],
  ["Global Merchants", "Unify multi-market pay-in, pay-out, wallets, and transaction visibility.", Users]
] as const;

const complianceItems = [
  "Canada MSB Registered",
  "Hong Kong MSO Application in Progress",
  "AML / KYB Ready",
  "Secure Fiat & Crypto Operations"
];

export function HomePageContent() {
  const { t } = usePreferences();
  return (
    <PublicShell>
      <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Badge variant="gold" className="mb-6">{t("Institutional payment infrastructure")}</Badge>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            {t("7GG Pay — Global Fiat & Crypto Payment Infrastructure")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slateText-secondary">
            {t("A next-generation payment platform for global merchants, cross-border businesses, and digital asset companies.")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild><Link href="/register">{t("Get Started")}<ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="secondary"><Link href="/contact">{t("Contact Sales")}</Link></Button>
            <Button asChild variant="ghost"><Link href="/developers">{t("View Developer Docs")}</Link></Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {["$128M monthly volume", "42 corridors", "99.98% mock uptime"].map((item) => (
              <div key={item} className="rounded-2xl border border-gold-500/15 bg-[color:var(--card)] p-4 text-sm text-slateText-secondary">
                <span className="block text-base font-semibold text-slateText-primary">{item.split(" ")[0]}</span>
                {t(item.split(" ").slice(1).join(" "))}
              </div>
            ))}
          </div>
        </div>
        <HeroVisual />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionIntro eyebrow="Products" title="One premium surface for payment operations" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productModules.map(([title, description, Icon]) => (
            <FeatureCard key={title} title={title} description={description} icon={Icon} />
          ))}
        </div>
      </section>

      <section className="border-y border-gold-500/15 bg-[color:var(--card)] py-12">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4">
          {complianceItems.map((item) => (
            <Card key={item} className="p-5">
              <BadgeCheck className="mb-4 h-6 w-6 text-gold-300" />
              <p className="text-sm font-medium">{t(item)}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionIntro eyebrow="Solutions" title="Built for global finance operators" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {useCases.map(([title, description, Icon]) => (
            <FeatureCard key={title} title={title} description={description} icon={Icon} items={["Pay-in", "Pay-out", "Reporting"]} />
          ))}
        </div>
      </section>

      <DeveloperPreview />
      <FinalCta />
    </PublicShell>
  );
}

function SectionIntro({ eyebrow, title }: { eyebrow: string; title: string }) {
  const { t } = usePreferences();
  return (
    <div className="mb-8">
      <p className="text-xs uppercase tracking-[0.24em] text-gold-300">{t(eyebrow)}</p>
      <h2 className="mt-3 text-3xl font-semibold">{t(title)}</h2>
    </div>
  );
}

function DeveloperPreview() {
  const { t } = usePreferences();
  const modules = [
    [TerminalSquare, "REST API", "v1/payments"],
    [Webhook, "Webhook", "payment.succeeded"],
    [Code2, "SDK", "Node / TS"],
    [ShieldCheck, "Sandbox", "Mock mode"],
    [BookOpen, "API Logs", "2,419 events"]
  ] as const;
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <Card className="grid gap-8 overflow-hidden p-6 md:grid-cols-[0.85fr_1.15fr] md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-gold-300">{t("Developers")}</p>
          <h2 className="mt-3 text-3xl font-semibold">{t("Developer portal preview")}</h2>
          <p className="mt-4 leading-7 text-slateText-secondary">{t("REST endpoints, webhook events, sandbox toggles, SDK surfaces, and API logs presented as UI-only artifacts.")}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {modules.map(([Icon, label, value]) => (
            <div key={label} className="rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-4">
              <Icon className="mb-5 h-5 w-5 text-gold-300" />
              <p className="text-sm font-medium">{t(label)}</p>
              <p className="mt-1 text-sm text-slateText-secondary">{value}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function FinalCta() {
  const { t } = usePreferences();
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20">
      <Card className="p-8 text-center">
        <h2 className="text-3xl font-semibold">{t("Start building with 7GG Pay")}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slateText-secondary">{t("Launch a mock account flow or speak with our team about global payment infrastructure.")}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild><Link href="/register">{t("Start your account")}</Link></Button>
          <Button asChild variant="secondary"><Link href="/contact">{t("Talk to our team")}</Link></Button>
        </div>
      </Card>
    </section>
  );
}

export function PublicListingPage({ kind }: { kind: "products" | "solutions" | "compliance" | "developers" | "pricing" | "contact" }) {
  const { t } = usePreferences();
  const titleMap = {
    products: "Products",
    solutions: "Solutions",
    compliance: "Compliance",
    developers: "Developers",
    pricing: "Pricing",
    contact: "Contact Sales"
  };
  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-5 py-14">
        <Badge variant="gold" className="mb-5">{t(titleMap[kind])}</Badge>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{t(pageHeadline(kind))}</h1>
        <p className="mt-4 max-w-2xl text-slateText-secondary">{t(pageDescription(kind))}</p>
      </section>
      {kind === "products" ? <ProductsSection /> : null}
      {kind === "solutions" ? <SolutionsSection /> : null}
      {kind === "compliance" ? <ComplianceSection /> : null}
      {kind === "developers" ? <DevelopersSection /> : null}
      {kind === "pricing" ? <PricingSection /> : null}
      {kind === "contact" ? <ContactSection /> : null}
    </PublicShell>
  );
}

function pageHeadline(kind: string) {
  return {
    products: "Payment products for fiat and digital asset operations",
    solutions: "Industry solutions for global merchants",
    compliance: "Compliance and security readiness",
    developers: "Developer-first payment infrastructure",
    pricing: "Transparent pricing surfaces for every stage",
    contact: "Talk to 7GG Pay sales"
  }[kind] ?? "7GG Pay";
}

function pageDescription(kind: string) {
  return {
    products: "Explore pay-in, pay-out, wallet, FX, gateway, and virtual account modules with mock UI previews.",
    solutions: "Premium workflows for commerce, trading, Web3, payment platforms, and digital asset businesses.",
    compliance: "A UI-only overview of registration, KYB, AML, monitoring, operations, and data security controls.",
    developers: "Preview mock APIs, webhooks, sandbox controls, SDK access, keys, logs, and code snippets.",
    pricing: "Plan cards with placeholder pricing, fees, spreads, API access, KYB support, and sales CTAs.",
    contact: "Use this mock contact form to present enterprise sales, compliance, and developer support paths."
  }[kind] ?? "";
}

function ProductsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {productModules.map(([title, description, Icon]) => (
          <FeatureCard key={title} title={title} description={description} icon={Icon} items={["Key features", "Mock UI preview card", "Operational controls"]} />
        ))}
      </div>
    </section>
  );
}

function SolutionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {useCases.map(([title, description, Icon]) => (
          <FeatureCard key={title} title={title} description={description} icon={Icon} items={["Treasury operations", "Payment management", "Risk visibility"]} />
        ))}
      </div>
    </section>
  );
}

function ComplianceSection() {
  const items = ["Canada MSB", "Hong Kong MSO Application", "KYC / KYB", "AML / CFT", "Transaction Monitoring", "Secure Operations", "Data Security"];
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <FeatureCard key={item} title={item} description={`${item} mock compliance capability for UI presentation.`} icon={ShieldCheck} items={["Policy surface", "Review workflow", "Audit trail"]} />
      ))}
    </section>
  );
}

function DevelopersSection() {
  const { t } = usePreferences();
  const apis = ["API Overview", "Payment API", "Payout API", "FX Quote API", "Webhook", "Sandbox", "API Key Preview"];
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {apis.map((api) => (
          <Card key={api} className="p-5">
            <KeyIcon title={api} />
            <p className="mt-4 font-semibold">{t(api)}</p>
            <p className="mt-2 text-sm text-slateText-secondary">{t("Mock developer module for API documentation and sandbox operations.")}</p>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <p className="mb-4 text-sm font-semibold text-gold-300">{t("Code block mockup")}</p>
        <pre className="overflow-auto rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-4 text-sm text-slateText-secondary">
{`POST /v1/payments
{
  "amount": "24880.00",
  "currency": "USD",
  "settlement": "USDT"
}`}
        </pre>
      </Card>
    </section>
  );
}

function KeyIcon({ title }: { title: string }) {
  const Icon = title.includes("Webhook") ? Webhook : title.includes("Key") ? KeyIconInner : TerminalSquare;
  return <Icon className="h-6 w-6 text-gold-300" />;
}

function KeyIconInner(props: React.ComponentProps<typeof TerminalSquare>) {
  return <TerminalSquare {...props} />;
}

function PricingSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 md:grid-cols-2 xl:grid-cols-4">
      <PricingCard plan="Starter" price="$0/mo" />
      <PricingCard plan="Business" price="$299/mo" featured />
      <PricingCard plan="Enterprise" price="Custom" />
      <PricingCard plan="Custom Pricing" price="Talk to us" />
    </section>
  );
}

function ContactSection() {
  const { t } = usePreferences();
  const fields = ["Name", "Company", "Email", "Phone", "Country", "Business type", "Monthly volume", "Message"];
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 lg:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <CardHeader><CardTitle>{t("Contact sales form")}</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {fields.map((field) => (
            <Input key={field} placeholder={t(field)} className={field === "Message" ? "md:col-span-2" : ""} />
          ))}
          <Button className="md:col-span-2">{t("Submit inquiry")}</Button>
        </CardContent>
      </Card>
      <div className="grid gap-5">
        {[
          ["Sales contact card", Mail],
          ["Compliance inquiry card", ShieldCheck],
          ["Developer support card", Code2]
        ].map(([title, Icon]) => (
          <Card key={title as string} className="p-5">
            <Icon className="mb-4 h-6 w-6 text-gold-300" />
            <p className="font-semibold">{t(title as string)}</p>
            <p className="mt-2 text-sm text-slateText-secondary">{t("Mock contact path for frontend presentation only.")}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function LoginPageContent() {
  const { t } = usePreferences();
  return (
    <div className="public-site min-h-screen px-5 py-8 text-slateText-primary">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Logo />
        <LanguageThemeControls compact={false} />
      </div>
      <div className="mx-auto mt-16 max-w-md">
        <Card>
          <CardHeader><CardTitle>{t("Login")}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder={t("Email")} />
            <Input placeholder={t("Password")} type="password" />
            <div className="flex items-center justify-between text-sm text-slateText-secondary">
              <label className="flex items-center gap-2"><input type="checkbox" />{t("Remember me")}</label>
              <Link href="/login">{t("Forgot password")}</Link>
            </div>
            <Button asChild className="w-full"><Link href="/dashboard">{t("Login")}</Link></Button>
            <p className="text-center text-sm text-slateText-secondary">{t("No account yet?")} <Link className="text-gold-300" href="/register">{t("Register")}</Link></p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function RegisterPageContent() {
  const { t } = usePreferences();
  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-5 py-14">
        <Badge variant="gold" className="mb-5">{t("Register")}</Badge>
        <h1 className="text-4xl font-semibold">{t("Choose your 7GG Pay account type")}</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            ["Personal Account", "Suitable for individuals, freelancers, and personal treasury management.", "Register Personal Account"],
            ["Business Account", "Suitable for merchants, cross-border ecommerce, trading companies, and Web3 companies.", "Register Business Account"]
          ].map(([title, desc, cta]) => (
            <Card key={title} className="p-6">
              <UserRound className="mb-5 h-8 w-8 text-gold-300" />
              <h2 className="text-2xl font-semibold">{t(title)}</h2>
              <p className="mt-3 text-slateText-secondary">{t(desc)}</p>
              <Button className="mt-6 w-full">{t(cta)}</Button>
            </Card>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-5 text-xl font-semibold">{t("Personal Registration")}</h2>
          <Stepper steps={["Basic information", "Identity information", "KYC document upload", "Review & submit"]} />
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Input placeholder={t("Name")} />
            <Input placeholder={t("Email")} />
            <FileUploadCard title="KYC document upload" />
            <FileUploadCard title="Proof of address preview" />
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="mb-5 text-xl font-semibold">{t("Business Registration")}</h2>
          <Stepper steps={["Company information", "Business address", "Directors / UBO", "Business document upload"]} />
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Input placeholder={t("Company")} />
            <Input placeholder={t("Country")} />
            <FileUploadCard title="Business document upload" />
            <FileUploadCard title="Intended use" />
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <div className="grid gap-3 md:grid-cols-3">
            {["Submitted", "Under Review", "Email verification required"].map((item) => (
              <div key={item} className="rounded-2xl border border-gold-500/15 bg-[color:var(--control)] p-4">
                <p className="font-semibold">{t(item)}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PublicShell>
  );
}
