"use strict";

const sceneNames = { aerial: "ClaraVid", ground: "SHIFT", indoor: "ScanNet" };
const sceneButtons = document.querySelectorAll("[data-scene]");

function showScene(scene) {
  for (const kind of ["raw", "instance"]) {
    document.getElementById(kind + "-plane").src = "assets/" + scene + "-" + kind + ".png";
  }
  document.getElementById("dataset").textContent = sceneNames[scene];
  document.getElementById("stage").setAttribute("aria-label", sceneNames[scene] + " " + scene + " raw scene and CrossSeg3D instance predictions");
  for (const button of sceneButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.scene === scene));
  }
}
for (const button of sceneButtons) {
  button.addEventListener("click", () => showScene(button.dataset.scene));
}

// Links stay native disabled buttons until a release address is configured.
for (const button of document.querySelectorAll("[data-resource]")) {
  const url = projectLinks[button.dataset.resource]?.trim();
  if (!url || !/^https?:\/\//i.test(url)) continue;
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  link.className = button.className;
  link.dataset.resource = button.dataset.resource;
  link.replaceChildren(...button.childNodes);
  button.replaceWith(link);
}

const dialog = document.getElementById("lightbox");
for (const opener of document.querySelectorAll(".zoom")) {
  opener.addEventListener("click", event => {
    if (typeof dialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const img = document.getElementById("light-img");
    img.src = opener.href;
    img.alt = opener.querySelector("img").alt;
    document.getElementById("light-title").textContent = opener.dataset.heading;
    dialog.showModal();
  });
}
document.getElementById("close-light").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

const copy = document.getElementById("copy");
const bib = document.getElementById("bib");
let resetCopy;
copy.addEventListener("click", async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(bib.textContent);
    copied = true;
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bib);
    selection.removeAllRanges();
    selection.addRange(range);
    try { copied = document.execCommand("copy"); } catch { /* Keep the selected text available for manual copying. */ }
    if (copied) selection.removeAllRanges();
  }
  const label = copied ? "Copied!" : "Text selected";
  document.getElementById("copy-status").textContent = copied ? "BibTeX copied." : "Citation selected. Use your device's copy command.";
  copy.querySelector("span").textContent = label;
  clearTimeout(resetCopy);
  resetCopy = setTimeout(() => { copy.querySelector("span").textContent = "Copy BibTeX"; }, 2200);
});

const sectionLinks = [...document.querySelectorAll(".topbar nav a")];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
let scrollPending = false;
function updateNavigation() {
  const anchor = document.querySelector(".site-head").offsetHeight + 36;
  let active = sections.filter(section => section.getBoundingClientRect().top <= anchor).at(-1);
  if (Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 3) active = sections.at(-1);
  for (const link of sectionLinks) {
    if (active && link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  scrollPending = false;
}
function scheduleNavigation() {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(updateNavigation);
  }
}
window.addEventListener("scroll", scheduleNavigation, { passive: true });
window.addEventListener("resize", scheduleNavigation);
updateNavigation();
