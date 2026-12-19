import { createFileRoute, Link } from "@tanstack/react-router";
import {
  EXTENSION_REPO_URL,
  KOFI_URL,
  LICENSE_URL,
  SOURCE_REPO_URL,
  SPONSORS_URL,
} from "@/lib/site";
import { seo } from "@/lib/seo";

const title = "Open source — Bifurc is AGPL-licensed";
const description =
  "Bifurc and its browser extension are open source under the GNU AGPL 3.0. Free for everyone, companies included.";

export const Route = createFileRoute("/open-source")({
  head: () => seo({ title, description, path: "/open-source" }),
  component: OpenSource,
});

const link = "text-primary underline-offset-4 hover:underline";

function OpenSource() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-20">
      <p className="text-sm font-medium text-muted-foreground">Open source</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Everything is open</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        The source of the app and of the browser extension is public. You can read it, build it,
        check what it sends, and propose changes.
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">What is public</h2>
      <ul className="mt-4 space-y-2 text-muted-foreground">
        <li>
          <a href={SOURCE_REPO_URL} className={link} target="_blank" rel="noreferrer noopener">
            bifurc
          </a>
          : the engine, the command line, the MCP server and the desktop app.
        </li>
        <li>
          <a href={EXTENSION_REPO_URL} className={link} target="_blank" rel="noreferrer noopener">
            bifurc-extension
          </a>
          : Bifurc Companion for Chrome and Firefox.
        </li>
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        This website's own repository stays private.
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">The license, in plain words</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
        <li>Anyone, companies included, may use Bifurc for free, change it and share it.</li>
        <li>
          If you share a changed version, or run one for others over a network, publish its source
          under the AGPL too.
        </li>
        <li>Keep the credit &ldquo;Bifurc, created by Harshal Kudale&rdquo;.</li>
        <li>A changed version you distribute needs its own name and logo.</li>
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        The text is the GNU Affero General Public License 3.0 or later, with an attribution and a
        trademark term:{" "}
        <a href={LICENSE_URL} className={link} target="_blank" rel="noreferrer noopener">
          read the LICENSE
        </a>
        .
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Using Bifurc at your company?</h2>
      <p className="mt-4 text-muted-foreground">
        You don&rsquo;t need permission. We&rsquo;d still love to hear about it: tell us through the{" "}
        <Link to="/contact" className={link}>
          contact form
        </Link>
        , and with your OK we&rsquo;ll list you as a user. If the AGPL doesn&rsquo;t work for your
        organization, ask through the same form for a separate license. Paying for it is up to you.
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Trademark</h2>
      <p className="mt-4 text-muted-foreground">
        Unmodified copies may be shared under the Bifurc name. A modified version you distribute
        needs its own name and logo.
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Contribute</h2>
      <p className="mt-4 text-muted-foreground">
        Bifurc is maintained by one person, so reviews can take a while and some pull requests are
        declined to keep the scope small. Open an issue before anything bigger than a bug fix. A
        contributor license agreement is required; a bot asks you on your first pull request. See{" "}
        <a
          href={`${SOURCE_REPO_URL}/blob/master/CONTRIBUTING.md`}
          className={link}
          target="_blank"
          rel="noreferrer noopener"
        >
          CONTRIBUTING.md
        </a>
        .
      </p>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Support Bifurc</h2>
      <p className="mt-4 text-muted-foreground">
        Bifurc is free. If it saves you time, you can support its development on{" "}
        <a href={KOFI_URL} className={link} target="_blank" rel="noreferrer noopener">
          Ko-fi
        </a>{" "}
        or{" "}
        <a href={SPONSORS_URL} className={link} target="_blank" rel="noreferrer noopener">
          GitHub Sponsors
        </a>
        , or star the repository.
      </p>
    </div>
  );
}
