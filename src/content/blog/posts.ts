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
    id: "local-profit-per-order",
    slug: "profit-per-order",
    title: "Profit Per Order: What's Really Left After Every Sale",
    excerpt:
      "Revenue is growing but the bank balance isn't. Here is how to work out what each order actually leaves you after discounts, product cost, shipping, fees, returns and ads.",
    coverImage: "/blog/profit-per-order-cover.png",
    category: cat("ecommerce"),
    tags: ["Profit per order", "Unit economics", "Ecommerce", "Daily P&L"],
    readingTime: 6,
    publishedAt: "2026-12-13T19:00:00.000Z",
    createdAt: "2026-12-13T19:00:00.000Z",
    seoTitle: "Profit Per Order: How to Calculate It for Your Ecommerce Brand",
    seoDescription:
      "Work out your real profit per order after discounts, COGS, shipping, fees, returns and ad spend, with a worked example and a simple weekly routine.",
    author: AUTHOR,
    content: `
<p>A lot of ecommerce founders have the same complaint: sales are up, the dashboard looks great, and yet there never seems to be any cash in the bank. Usually the reason is simple. Nobody has worked out what a single order actually leaves behind.</p>

<p>Revenue tells you how much came in. <strong>Profit per order</strong> tells you how much you get to keep. Until you know that number, growing faster can make things worse, not better.</p>

<h2>What goes into profit per order</h2>

<p>Start with what the customer paid and take away every cost that comes with that order:</p>

<ul>
<li><strong>Discounts</strong> from codes, bundles and free gifts</li>
<li><strong>Product cost (COGS)</strong>, including inbound freight and duties if you import</li>
<li><strong>Shipping and packaging</strong> to the customer</li>
<li><strong>Payment and platform fees</strong>, such as Shopify, Stripe, PayPal or marketplace commissions</li>
<li><strong>Returns and refunds</strong>, as an average cost per order</li>
<li><strong>Ad spend per order</strong>, meaning total marketing spend divided by total orders</li>
</ul>

<p>What is left is your profit per order before fixed costs like salaries, rent and software.</p>

<h2>A worked example</h2>

<p>Take an activewear brand with an average order of $80. These figures are assumptions for illustration, so swap in your own:</p>

<p><img src="/blog/profit-per-order-waterfall.png" alt="Waterfall chart showing an $80 order reduced by discount, product cost, shipping, fees, returns and ads to $11.80 profit" style="width:100%;height:auto" /></p>

<ul>
<li>Discount: $6</li>
<li>Product cost: $24</li>
<li>Shipping and packaging: $9</li>
<li>Payment and platform fees (about 3%): $2.20</li>
<li>Returns and refunds: $5</li>
<li>Ad spend per order: $22</li>
</ul>

<p>That leaves about <strong>$11.80</strong> per order, roughly <strong>15%</strong> of the order value. Out of an $80 sale, less than $12 is actually yours.</p>

<h2>Why the bank balance doesn't match the dashboard</h2>

<p>Now add fixed costs. Say the brand spends $15,000 a month on salaries, rent, software and agencies, and ships 1,000 orders a month. That is $15 of fixed cost for every order.</p>

<p>So each order leaves $11.80, but needs $15 to cover the overheads. The brand is losing around $3 on every order, and more orders at the same economics just mean bigger monthly losses. Revenue goes up, cash goes down.</p>

<p>The fix is rarely "sell more". It is usually one of these:</p>

<ul>
<li>Raise the average order value with bundles or a free-shipping threshold</li>
<li>Cut discounting that isn't bringing in new customers</li>
<li>Renegotiate product or shipping costs</li>
<li>Bring ad spend per order down by fixing weak campaigns</li>
<li>Get more repeat orders, which come with little or no ad cost</li>
</ul>

<h2>Track it daily, not quarterly</h2>

<p>Most brands only see these numbers when the accountant closes the books, weeks after the money is gone. By then a bad promotion or an expensive campaign has already done its damage.</p>

<p>A <strong>daily P&amp;L</strong> fixes that. It pulls orders from your store and marketplaces, matches them to product costs, shipping, fees and ad spend, and shows profit per order for each day and each channel. When a discount code or a campaign starts losing money, you see it the next morning instead of next quarter.</p>

<h2>Common mistakes</h2>

<ul>
<li><strong>Using one average for every product.</strong> A hero product and a low-margin add-on can have completely different profit per order.</li>
<li><strong>Forgetting discounts.</strong> Discount codes quietly eat a big share of margin, especially during sale periods.</li>
<li><strong>Counting returns too late.</strong> Returns land weeks after the sale, so the original day looks better than it really was.</li>
<li><strong>Taking ad platform numbers at face value.</strong> Use your total ad spend divided by your total orders, not what each platform claims.</li>
</ul>

<h2>What to do this week</h2>

<ol>
<li>Take last month's total revenue, discounts, product cost, shipping, fees, refunds and ad spend.</li>
<li>Divide each by the number of orders to get your cost per order.</li>
<li>Subtract them from your average order value to get profit per order, then compare it with your fixed costs per order.</li>
</ol>

<p>If profit per order doesn't cover fixed costs per order, that is the first thing to fix before you spend more on growth.</p>

<p><em>Want to check your own margins? Try our <a href="/calculators">free calculators</a>, or <a href="/book-consultation">book a call</a> and we will help you set up a daily P&amp;L for your brand.</em></p>
`,
  },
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
    seoTitle: "Break-Even ROAS: How to Calculate It (With Example)",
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

<p><img src="/blog/break-even-roas-order-split.png" alt="How a $60 order splits into product cost, shipping, fees, returns and what is left for ads and profit" style="width:100%;height:auto" /></p>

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
