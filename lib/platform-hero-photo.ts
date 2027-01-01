import type { LegacySource } from "./routes.ts";

const photo = /<img src="\/assets\/photos\/front-desk-1000\.jpg"[\s\S]*?>/;

const replacement = `<img src="/article-photos/bench-chat-portrait-1000.jpg"
               srcset="/article-photos/bench-chat-portrait-560.jpg 560w, /article-photos/bench-chat-portrait-1000.jpg 1000w"
               sizes="(max-width: 900px) 100vw, 500px"
               width="1000" height="1250" fetchpriority="high" decoding="async"
               alt="A gym team member talking with a member across a bench in the gym">`;

/** Uses the iStock photo at the top of the Platform page. The frozen source stays as it is. */
export function replacePlatformHeroPhoto(markup: string, source: LegacySource): string {
  if (source !== "platform/index.html") return markup;
  if (!photo.test(markup)) throw new Error("Platform hero photo not found");
  return markup.replace(photo, () => replacement);
}
