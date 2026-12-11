// Coming-soon screen: drifting "scanning" frequency + copy-email button.
// The page works fine without this file — it only adds the small extras.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
