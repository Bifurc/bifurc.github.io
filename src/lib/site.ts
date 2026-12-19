import release from "./release.json";

export const MICROSOFT_STORE_PRODUCT_ID = "9NCB4FDZZQPV";
export const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9ncb4fdzzqpv";
/**
 * Microsoft's small web installer for the Store build: an .exe signed by Microsoft that installs the
 * Store package without opening the Store, so SmartScreen does not stop it the way it stops our own
 * unsigned installer.
 */
export const MICROSOFT_STORE_INSTALLER_URL = `https://get.microsoft.com/installer/download/${MICROSOFT_STORE_PRODUCT_ID}?cid=website_cta_psi`;
/** winget installs the same Store-signed package from the msstore source. */
export const WINGET_INSTALL_COMMAND = "winget install Bifurc";
export const UNIX_INSTALL_COMMAND =
  "curl -fsSL https://github.com/Bifurc/bifurc/releases/latest/download/install.sh | sh";
export const CHROME_EXTENSION_URL =
  "https://chromewebstore.google.com/detail/bifurc-companion/dcifgipphabedoiemccjpocgiganpjhi";
export const CHROME_EXTENSION_LABEL = "Add to Chrome";
export const FIREFOX_EXTENSION_URL =
  "https://addons.mozilla.org/en-US/firefox/addon/bifurc-companion/";
export const FIREFOX_EXTENSION_LABEL = "Add to Firefox";
export const MICROSOFT_STORE_REVIEW_URL = `${MICROSOFT_STORE_URL}#ratings-and-reviews`;
export const CHROME_EXTENSION_REVIEW_URL = `${CHROME_EXTENSION_URL}/reviews`;
export const FIREFOX_EXTENSION_REVIEW_URL = `${FIREFOX_EXTENSION_URL}reviews/`;
/**
 * Where the contact form POSTs JSON: a webhook sink that only delivers to us. It comes from the build
 * (the VITE_CONTACT_FORM_ENDPOINT secret of the Deploy workflow), so the repository holds no endpoint; without
 * it the form points people to GitHub issues instead.
 */
export const CONTACT_FORM_ENDPOINT: string = import.meta.env["VITE_CONTACT_FORM_ENDPOINT"] ?? "";
/** The version of the newest release. The Deploy workflow writes `src/lib/release.json` from GitHub. */
export const APP_VERSION = release.version;

/** The public repository: source, releases and the issue tracker. */
export const RELEASES_REPO = "Bifurc/bifurc";
export const SOURCE_REPO_URL = `https://github.com/${RELEASES_REPO}`;
export const RELEASES_REPO_URL = SOURCE_REPO_URL;
export const RELEASES_URL = `${SOURCE_REPO_URL}/releases`;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
export const REPORT_BUG_URL = `${SOURCE_REPO_URL}/issues/new/choose`;
export const ISSUES_URL = `${SOURCE_REPO_URL}/issues`;
export const EXTENSION_REPO_URL = "https://github.com/Bifurc/bifurc-extension";
export const LICENSE_URL = `${SOURCE_REPO_URL}/blob/master/LICENSE`;
export const KOFI_URL = "https://ko-fi.com/codewrath";
export const SPONSORS_URL = "https://github.com/sponsors/HarshalKudale";
/** Downloads of the old bifurc-releases repository, added to the live count of the app repository. */
export const LEGACY_DOWNLOADS = 73;
