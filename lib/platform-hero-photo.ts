import type { LegacySource } from "./routes.ts";

const split = /<div class="hero">\s*<div class="wrap">\s*<div class="split">\s*<div>([\s\S]*?)<\/div>\s*<div>\s*<figure class="shot shot-portrait">[\s\S]*?<\/figure>\s*<\/div>\s*<\/div>/;

/** Puts the top of the Platform page over a full-width photo, like Home and Gym CRM. The words and the frozen source stay as they are. */
export function replacePlatformHeroPhoto(markup: string, source: LegacySource): string {
  if (source !== "platform/index.html") return markup;
  if (!split.test(markup)) throw new Error("Platform hero not found");
  return markup.replace(split, (_, copy: string) => `<div class="photo-hero photo-hero--platform">
  <div class="photo-hero__panel">
    <img class="photo-hero__photo" src="/article-photos/bench-chat-full-1600.jpg" srcset="/article-photos/bench-chat-full-800.jpg 800w, /article-photos/bench-chat-full-1600.jpg 1600w" sizes="(max-width: 1440px) 100vw, 1060px" width="1600" height="1067" fetchpriority="high" decoding="async" alt="A gym team member talking with a member across a bench in the gym">
    <div class="photo-hero__copy">${copy
      .replace('<span class="kicker">The platform</span>', '<p class="photo-hero__eyebrow">The platform</p>')
      .replace('<p class="lede">', '<p class="photo-hero__lede">')}</div>
  </div>
</div>
<div class="hero hero--below-photo">
  <div class="wrap">`);
}
