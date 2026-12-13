// Blog posts stored in the website itself (no backend needed).
// Posts from the admin panel are shown alongside these when the API is up.
import type { BlogCategory, BlogPostForPage } from "@/lib/api/blog";

const AUTHOR = {
  id: "parag-bhutani",
  name: "Parag Bhutani",
  bio: "Founder, Merraki Solutions",
  avatarUrl: null,
};

export const LOCAL_CATEGORIES: BlogCategory[] = [
  { id: "local-ecommerce", name: "Ecommerce & D2C", slug: "ecommerce", createdAt: "2026-12-14T00:00:00.000Z", updatedAt: "2026-12-14T00:00:00.000Z" },
  { id: "local-saas", name: "SaaS", slug: "saas", createdAt: "2026-12-14T00:00:00.000Z", updatedAt: "2026-12-14T00:00:00.000Z" },
];

const cat = (slug: string) => {
  const c = LOCAL_CATEGORIES.find((x) => x.slug === slug)!;
  return { id: c.id, name: c.name, slug: c.slug };
};

export const LOCAL_POSTS: BlogPostForPage[] = [
  {
    id: "local-break-even-roas",
    slug: "break-even-roas",
    title: "Break-Even ROAS: The Number to Know Before You Scale Ads",
    excerpt:
      "Your ads dashboard says ROAS 2.5. Is that profit or loss? Here is how to work out the ROAS where an order stops losing money, with a worked example.",
    coverImage: "/blog/break-even-roas-cover.png",
    category: cat("ecommerce"),
    tags: ["ROAS", "Unit economics", "Ecommerce", "Paid ads"],
    readingTime: 6,
    publishedAt: "2026-12-13T18:00:00.000Z",
    createdAt: "2026-12-13T18:00:00.000Z",
    seoTitle: "Break-Even ROAS: How to Calculate It (With Example) | Merraki",
    seoDescription:
      "Learn how to calculate break-even ROAS for your ecommerce brand from your real margins, and how to set a target ROAS that leaves profit.",
    author: AUTHOR,
    content: `
<p>Most ecommerce founders know their ROAS. Fewer know the ROAS they actually <strong>need</strong>. Those are two very different numbers, and the gap between them is where a lot of brands quietly lose money while revenue keeps going up.</p>

<p>If your Meta or Google dashboard shows a ROAS of 2.5, is that good? It depends entirely on your margins. For one brand, 2.5 is very profitable. For another, every order at 2.5 is a loss.</p>

<h2>What break-even ROAS means</h2>

<p>ROAS (return on ad spend) is revenue divided by ad spend. A ROAS of 3 means every $1 of ads brought $3 of revenue.</p>

<p><strong>Break-even ROAS</strong> is the ROAS where an order neither makes nor loses money after paying for the product, shipping, fees and the ad itself. Below it, each new order loses money. Above it, each new order adds profit.</p>

<p>The formula is simple:</p>

<blockquote><p><strong>Break-even ROAS = 1 ÷ contribution margin before ads</strong></p></blockquote>

<p>Contribution margin before ads is what is left from each $1 of revenue after all the costs that come with an order, but before marketing.</p>

<h2>A worked example</h2>

<p>Take a home and kitchen brand with an average order value of $60. These are assumptions for illustration, so plug in your own numbers:</p>

<ul>
<li>Product cost (COGS): $18</li>
<li>Shipping and packaging: $7</li>
<li>Payment and platform fees (about 3%): $1.80</li>
<li>Returns, refunds and discounts (about 5%): $3</li>
</ul>

<p><img src="/blog/break-even-roas-order-split.png" alt="How a $60 order splits into product cost, shipping, fees, returns and what is left for ads and profit" width="1200" height="460" /></p>

<p>That leaves about <strong>$30.20</strong> per order before ads, or roughly <strong>50%</strong> of the order value.</p>

<p>Break-even ROAS = 1 ÷ 0.50 = <strong>about 2.0</strong>.</p>

<p>So this brand needs a ROAS of 2.0 just to stand still on the first order. A dashboard ROAS of 2.5 is profitable here. If the same brand had higher shipping costs and a 35% margin, its break-even ROAS would be about 2.9, and that same 2.5 would lose money on every order.</p>

<h2>From break-even to target ROAS</h2>

<p>Break-even is the floor, not the goal. You also have rent, salaries, software and your own pay to cover. A simple way to set a target:</p>

<blockquote><p><strong>Target ROAS = 1 ÷ (contribution margin − profit you want per order)</strong></p></blockquote>

<p>If the brand above wants to keep 15% of each order as profit, ads can take 50% − 15% = 35% of revenue. Target ROAS = 1 ÷ 0.35 = <strong>about 2.9</strong>.</p>

<h2>When a lower ROAS is fine</h2>

<p>If customers come back and buy again, the first order does not have to carry all the ad cost. A brand with strong repeat purchases can accept a first-order ROAS below break-even, as long as the profit from repeat orders over the next few months covers the gap.</p>

<p>The catch: this only works if you actually measure repeat rate and the margin on repeat orders. Assuming customers will come back is how brands talk themselves into losing money on every acquisition.</p>

<h2>Common mistakes</h2>

<ul>
<li><strong>Trusting platform ROAS as-is.</strong> Ad platforms tend to claim credit for sales that would have happened anyway. Compare against the revenue you actually see in your store and bank.</li>
<li><strong>Leaving out returns and discounts.</strong> A 10% return rate can move your break-even ROAS noticeably.</li>
<li><strong>Using one number for every product.</strong> A high-margin hero product and a low-margin bundle have very different break-even points.</li>
<li><strong>Forgetting it changes.</strong> When shipping rates, supplier prices or discounts change, your break-even ROAS changes with them.</li>
</ul>

<h2>What to do this week</h2>

<ol>
<li>Pull your last 30 days of orders and work out your real cost per order: COGS, shipping, fees, returns and discounts.</li>
<li>Calculate your contribution margin before ads and your break-even ROAS.</li>
<li>Set a target ROAS that leaves room for profit, and compare it with what your campaigns actually deliver.</li>
</ol>

<p>If your blended ROAS is below break-even, scaling ad spend will scale your losses. Fix the margin or the campaigns first, then scale.</p>

<p><em>Want a quick check? Try our <a href="/calculators">free calculators</a>, or <a href="/book-consultation">book a call</a> and we will help you build a daily view of profit per order.</em></p>
`,
  },
];
