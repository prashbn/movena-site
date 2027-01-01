import type { LegacySource } from "./routes.ts";

const photo = /<figure class="shot shot-portrait">\s*<img src="\/assets\/photos\/front-desk-1000\.jpg"[\s\S]*?>/;

// Wide frame in the photo's own 3:2 shape, so nobody in it is cut off.
const replacement = `<figure class="shot shot-feature">
          <img src="/article-photos/bench-chat-full-1600.jpg"
               srcset="/article-photos/bench-chat-full-800.jpg 800w, /article-photos/bench-chat-full-1600.jpg 1600w"
               sizes="(max-width: 900px) 100vw, 560px"
               width="1600" height="1067" fetchpriority="high" decoding="async"
               alt="A gym team member talking with a member across a bench in the gym">`;

/** Uses the iStock photo at the top of the Platform page. The frozen source stays as it is. */
export function replacePlatformHeroPhoto(markup: string, source: LegacySource): string {
  if (source !== "platform/index.html") return markup;
  if (!photo.test(markup)) throw new Error("Platform hero photo not found");
  return markup.replace(photo, () => replacement);
}
