// Coming-soon screen: feature name, drifting "scanning" frequency + copy-email button.
// The page works fine without this file — it only adds the small extras.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Which feature is coming soon? ---------- */
// ?feature=projects in the link wins over data-feature="..." on <body>
function getFeature() {
  const fromLink = new URLSearchParams(location.search).get("feature");
  const raw = fromLink || document.body.dataset.feature || "";
  // "my-cool_feature" -> "my cool feature", and keep it short
  return raw.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
}

const feature = getFeature();

if (feature) {
  const upper = feature.toUpperCase();
  const titleCase = feature.replace(/\b\w/g, (c) => c.toUpperCase());

  const label = document.getElementById("feature-label");
  const tagline = document.getElementById("feature-tagline");

  // textContent / text nodes only, so a link can't inject HTML
  if (label) label.textContent = `CHANNEL // ${upper}`;
  if (tagline) {
    tagline.replaceChildren(
      `The ${upper} section is still being built.`,
      document.createElement("br"),
      "Stand by for the full transmission."
    );
  }
  document.title = `${titleCase} — Coming Soon — Jeff Tielen`;
}

/* ---------- Frequency that keeps scanning ---------- */
const freqEl = document.getElementById("scan-freq");

if (freqEl && !reducedMotion) {
  setInterval(() => {
    const value = 80 + Math.random() * 80;
    freqEl.textContent = value.toFixed(2).padStart(6, "0");
  }, 140);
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
      copyBtn.textContent = "COPIED";
    } catch {
      // clipboard not available (e.g. opened as a local file): select it instead
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyBtn.textContent = "SELECTED";
    }
    setTimeout(() => (copyBtn.textContent = "COPY"), 1800);
  });
}
