const imageSlots = typeof siteConfig === "undefined" ? {} : siteConfig.images;

function validImageSources(sources) {
  return Array.isArray(sources) && sources.length > 0 &&
    sources.every((source) => source && typeof source.src === "string" &&
      /^images\/[a-zA-Z0-9_/-]+\.(?:jpg|jpeg|png|webp)$/.test(source.src) &&
      !source.src.includes("//") &&
      Number.isSafeInteger(source.width) && source.width > 0) &&
    new Set(sources.map((source) => source.width)).size === sources.length;
}

function sourceSet(sources) {
  return sources.map((source) => `${source.src} ${source.width}w`).join(", ");
}

for (const name of ["hero", "destinations", "craftsmanship", "sailing", "network"]) {
  const image = imageSlots && imageSlots[name];
  if (image === null || image === undefined) continue;

  if (typeof image.alt !== "string" || !image.alt.trim() ||
      !validImageSources(image.desktop) ||
      (name === "hero" && !validImageSources(image.mobile))) {
    console.error(`Invalid image configuration for ${name}; keeping the existing gradient.`);
    continue;
  }

  const slot = document.querySelector(`#image-${name}`);
  const img = slot.querySelector("img");
  const showImage = () => {
    slot.classList.add("is-loaded");
    slot.classList.remove("image-failed");
    slot.removeAttribute("aria-hidden");
  };
  const showFallback = () => {
    slot.classList.remove("is-loaded");
    slot.classList.add("image-failed");
    slot.setAttribute("aria-hidden", "true");
    console.error(`Could not load configured image for ${name}; keeping the existing gradient.`);
  };
  img.addEventListener("load", showImage);
  img.addEventListener("error", showFallback);

  img.alt = image.alt.trim();
  if (name === "hero") slot.querySelector("source").srcset = sourceSet(image.mobile);
  img.srcset = sourceSet(image.desktop);
  img.src = image.desktop.reduce((largest, source) => source.width > largest.width ? source : largest).src;
  if (img.complete) {
    if (img.naturalWidth > 0) showImage();
    else showFallback();
  }
}
