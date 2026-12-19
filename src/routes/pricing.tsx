import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloadCta } from "@/components/site/DownloadCta";
import { seo } from "@/lib/seo";
import { LICENSE_URL } from "@/lib/site";

const title = "Pricing — Bifurc is free";
const description =
  "Bifurc is free and open source, for individuals and companies, with every feature and no limits. No account and no billing.";

export const Route = createFileRoute("/pricing")({
  head: () => seo({ title, description, path: "/pricing" }),
  component: Pricing,
});

function Pricing() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-32 text-center">
      <p className="text-sm font-medium text-muted-foreground">Pricing</p>
      <h1 className="mt-6 text-7xl font-semibold tracking-tight sm:text-8xl">Free</h1>
      <p className="mt-4 max-w-xl text-sm text-muted-foreground">
        Free and open source under the{" "}
        <a href={LICENSE_URL} className="underline underline-offset-2 hover:text-foreground">
          GNU AGPL 3.0
        </a>
        , for individuals and companies alike. Need a different license for your organization? Use
        the{" "}
        <Link to="/contact" className="underline underline-offset-2 hover:text-foreground">
          contact form
        </Link>
        .
      </p>
      <div className="mt-12">
        <DownloadCta />
      </div>
    </div>
  );
}
