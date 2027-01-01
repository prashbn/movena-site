import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { blogPath, blogPostBySlug, blogPosts } from "../lib/blog.ts";

const allowedSourceHosts = new Set([
  "docs.kisi.io",
  "docs.stripe.com",
  "movena.com.au",
  "www.ais.gov.au",
  "www.getkisi.com",
  "www.health.gov.au",
  "www.healthdirect.gov.au",
  "www.oaic.gov.au",
  "hyrox.com",
  "developer.apple.com",
  "learn.chatgpt.com",
  "hbr.org",
  "www.acma.gov.au",
  "www.accc.gov.au",
  "www.safeworkaustralia.gov.au",
  "www.nccih.nih.gov",
  "www.cochrane.org",
]);

test("the blog publishes distinct, static member and owner articles", () => {
  assert.deepEqual(
    blogPosts.map((post) => post.slug),
    [
      "movement-and-mental-health",
      "strength-training-for-everyday-movement",
      "how-to-fuel-for-hyrox",
      "running-a-24-7-gym-without-reception",
      "australian-gym-software-migration-checklist",
      "card-becs-payto-for-gym-memberships",
      "notice-member-drift-before-cancellation",
      "questions-before-choosing-gym-software",
      "from-dashboards-to-conversations",
      "why-gyms-should-prioritise-a-sales-agent",
      "late-cancellation-and-no-show-fees",
      "choose-your-spot-reformer-floor-plans",
      "yoga-stillness-and-flexibility",
      "switching-gym-software",
    ],
  );

  assert.equal(new Set(blogPosts.map((post) => post.slug)).size, 14);
  assert.equal(blogPostBySlug("missing-article"), undefined);

  for (const post of blogPosts) {
    assert.equal(blogPostBySlug(post.slug), post);
    assert.equal(blogPath(post.slug), `/blog/${post.slug}/`);
    assert.match(post.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(post.readingTime, /^\d+ minute read$/);
    assert.ok(post.introduction.length >= 2);
    assert.ok(post.sections.length >= 4);
    assert.ok(post.sources.length >= 2);
    assert.match(post.safetyNote, /General information only/);

    for (const source of post.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, "https:");
      assert.ok(
        allowedSourceHosts.has(url.hostname),
        `${post.slug} uses an unapproved source host: ${url.hostname}`,
      );
    }
  }
});

test("the ChatGPT and Siri announcement stays precise about access and availability", () => {
  const announcement = blogPostBySlug("from-dashboards-to-conversations");

  assert.ok(announcement);
  assert.match(JSON.stringify(announcement), /authorised team members/);
  assert.match(JSON.stringify(announcement), /supported booking actions/);
  assert.match(JSON.stringify(announcement), /permissions and location boundaries/);
  assert.doesNotMatch(
    JSON.stringify(announcement),
    /world['’]?s first|OpenAI (?:approved|endorsed)|official OpenAI partner/i,
  );
});

test("the sales agent article keeps the team and channel limits clear", () => {
  const article = JSON.stringify(blogPostBySlug("why-gyms-should-prioritise-a-sales-agent"));

  assert.match(article, /It doesn’t replace them/);
  assert.match(article, /Instagram and Facebook Messenger are coming soon/);
  assert.match(article, /optional add-on for each location/);
  assert.match(article, /check that you have consent/);
  assert.doesNotMatch(article, /\d+ times more likely|on autopilot|never lose a lead|guarantee/i);
});

test("the attendance fees article stays fair and makes no promises", () => {
  const article = JSON.stringify(blogPostBySlug("late-cancellation-and-no-show-fees"));

  assert.match(article, /rarely have to charge it/);
  assert.match(article, /Tell your current members in writing before it starts/);
  assert.match(article, /isn’t legal advice/);
  assert.match(article, /doesn’t stop a member booking or coming in/);
  assert.doesNotMatch(article, /guarantee|extra revenue|new revenue|\d+%|credits?\b/i);
});

test("the floor plan article promises choosing a spot on the web only", () => {
  const article = JSON.stringify(blogPostBySlug("choose-your-spot-reformer-floor-plans"));

  assert.match(article, /choose their spot when they book on the web/);
  assert.match(article, /A booking made another way gets the first available spot/);
  assert.match(article, /If your waitlist rules move someone in/);
  assert.doesNotMatch(article, /phone|in the app|guarantee|\d+%|credits?\b/i);
});

test("owner articles keep product and supplier boundaries explicit", () => {
  const access = blogPostBySlug("running-a-24-7-gym-without-reception");
  const payments = blogPostBySlug("card-becs-payto-for-gym-memberships");
  const buyingGuide = blogPostBySlug(
    "questions-before-choosing-gym-software",
  );

  assert.ok(access);
  assert.ok(payments);
  assert.ok(buyingGuide);
  assert.match(JSON.stringify(access), /Kisi remains authoritative/);
  assert.match(JSON.stringify(access), /does not replace/);
  assert.match(JSON.stringify(payments), /own Stripe account/);
  assert.match(JSON.stringify(payments), /delayed-notification method/);
  assert.match(JSON.stringify(buyingGuide), /roadmap items/);
  assert.doesNotMatch(JSON.stringify(blogPosts), /free trial|automated journeys/i);
});

test("health and performance articles carry explicit safety boundaries", () => {
  const mentalHealth = blogPostBySlug("movement-and-mental-health");
  const strength = blogPostBySlug("strength-training-for-everyday-movement");
  const hyrox = blogPostBySlug("how-to-fuel-for-hyrox");

  assert.ok(mentalHealth);
  assert.ok(strength);
  assert.ok(hyrox);

  assert.match(mentalHealth.safetyNote, /not a substitute for mental-health care/i);
  assert.match(JSON.stringify(mentalHealth.sections), /13 11 14/);
  assert.match(strength.safetyNote, /not an individual exercise prescription/i);
  assert.match(hyrox.safetyNote, /not personalised sports-nutrition or medical advice/i);
  assert.match(JSON.stringify(hyrox.sections), /food-first/i);
});

test("blog routes provide static generation, metadata, structured data and responsive layouts", () => {
  const indexPage = readFileSync("app/blog/page.tsx", "utf8");
  const articlePage = readFileSync("app/blog/[slug]/page.tsx", "utf8");
  const sitemap = readFileSync("app/sitemap.ts", "utf8");
  const header = readFileSync("components/site-header.tsx", "utf8");
  const footer = readFileSync("components/site-footer.tsx", "utf8");
  const css = readFileSync("styles/blog.css", "utf8");

  assert.match(indexPage, /blogStructuredData/);
  assert.match(articlePage, /generateStaticParams/);
  assert.match(articlePage, /dynamicParams = false/);
  assert.match(articlePage, /generateMetadata/);
  assert.match(articlePage, /articleStructuredData/);
  assert.match(articlePage, /twitter:[\s\S]*post\.image/);
  assert.match(articlePage, /By Movena/);
  assert.match(articlePage, /rel="external"/);
  assert.match(sitemap, /blogPosts/);
  assert.match(sitemap, /lastModified/);
  assert.match(header, /href: "\/blog\/", label: "Blog"/);
  assert.match(footer, /href="\/blog\/">Blog/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /@media \(max-width: 620px\)/);
  assert.match(css, /\.blog-hero__inner[\s\S]*row-gap: 1\.25rem/);
  assert.match(css, /\.blog-hero__inner[\s\S]*max-width: 1320px/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(indexPage + articlePage, /fetch\s*\(|use client|CMS/i);
});

test("the switching article names other products without making claims about them", () => {
  const article = blogPostBySlug("switching-gym-software");
  assert.ok(article);
  const named = /Mindbody|Glofox|Wodify/;
  assert.match(article.title, named);
  assert.match(article.safetyNote, /trade marks of their owners[.] Movena isn’t connected with them/);
  assert.doesNotMatch(JSON.stringify([article.introduction, article.sections]), named);
});
