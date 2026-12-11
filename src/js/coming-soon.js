// Coming-soon page: shows which station (feature) this is, parks the
// needle on it, and handles "Go Back" and copying the email address.
// The page works without this file; it only adds these extras.

/* ---------- Where each station sits on the home tuner ----------
   Keep these in sync with --pro / --av in home.css.
   Features not listed here park the needle in the middle. */
const STATIONS = {
  "professional": "27%",
  "audiovisual": "73%",
  "audiovisual experience": "73%",
};

/* ---------- Which feature is coming soon? ---------- */
// ?feature=projects in the link wins over data-feature="..." on <body>
function getFeature() {
  const fromLink = new URLSearchParams(location.search).get("feature");
  const raw = fromLink || document.body.dataset.feature || "";
  // "my-cool_feature" -> "my cool feature", lowercase, kept short
  return raw.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 40);
}

const feature = getFeature();

if (feature) {
  const name = document.getElementById("station-name");
  const status = document.getElementById("station-status");
  const dial = document.getElementById("dial");
  const titleCase = feature.replace(/\b\w/g, (c) => c.toUpperCase());

  // textContent only, so a link can't inject HTML
  if (name) name.textContent = feature;
  if (status) status.hidden = false;
  if (dial && STATIONS[feature]) dial.style.setProperty("--needle", STATIONS[feature]);
  document.title = `${titleCase} — coming soon — Jeff Tielen`;
}

/* ---------- Go Back ----------
   Return to the page the visitor came from on this site.
   With no such page (opened directly, or from another site),
   the link's own href takes them to the home page. */
const backLink = document.getElementById("go-back");

if (backLink) {
  backLink.addEventListener("click", (event) => {
    let cameFromThisSite = false;
    try {
      cameFromThisSite = document.referrer !== "" &&
        new URL(document.referrer).origin === location.origin;
    } catch {
      cameFromThisSite = false;
    }

    if (cameFromThisSite && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}

/* ---------- Copy email ---------- */
const emailLink = document.getElementById("contact-email");
const copyBtn = document.getElementById("copy-email");

if (emailLink && copyBtn) {
  copyBtn.hidden = false;
  copyBtn.addEventListener("click", async () => {
    const address = emailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      copyBtn.textContent = "Copied";
    } catch {
      // clipboard not available (e.g. opened as a local file): select it instead
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyBtn.textContent = "Selected";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });
}
