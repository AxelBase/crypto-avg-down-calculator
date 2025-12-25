<!-- src/routes/blog/posts/post3/+page.svelte -->

<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>How to Use This Calculator: Step-by-Step Guide | Crypto Average Down Calculator</title>
  <meta name="description" content="A complete beginner-friendly guide on how to use the Crypto Average Down Calculator effectively with clear examples and best practices." />
  <meta property="og:title" content="How to Use This Calculator: Step-by-Step Guide | Crypto Average Down Calculator" />
  <meta property="og:description" content="A complete beginner-friendly guide on how to use the Crypto Average Down Calculator effectively with clear examples and best practices." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>How to Use This Calculator: Step-by-Step Guide</p>
  </div>

  <article class="prose">
    <h1>How to Use This Calculator: Step-by-Step Guide</h1>
   
    <p class="post-meta">Published: December 25, 2025</p>
   
    <p>This simple yet powerful calculator helps cryptocurrency investors quickly determine their new average cost after adding to a position at a lower price. Whether you are managing Bitcoin, Ethereum, or any altcoin, following these steps ensures accurate results every time.</p>
   
    <h2>Step 1: Gather Your Original Purchase Details</h2>
    <p>Start with your initial investment. You need two pieces of information: the amount of cryptocurrency you originally bought and the price per unit at that time. These values can come from your exchange history or wallet records. Be precise, especially with fractional amounts common in crypto.</p>
   
    <h2>Step 2: Record Your New Purchase</h2>
    <p>Next, enter the details of the additional buy during the dip. Include how many units you purchased and the price paid per unit. This is typically lower than your original price, which is why averaging down works to reduce your overall cost basis.</p>
   
    <h2>Step 3: Input the Values</h2>
    <p>On the calculator page, fill in all four fields: Original Amount, Original Price, New Amount, and New Price. The form accepts decimal values for both quantity and price, accommodating real-world trading scenarios. All fields are required and must be positive numbers.</p>
   
    <h2>Step 4: Calculate and Review Results</h2>
    <p>Click the Calculate button. Instantly, the tool displays three key results: your new average price per unit, total units now owned, and total amount invested across both purchases. These figures update in real time without page reloads.</p>
   
    <h2>Understanding the Output</h2>
    <ul>
      <li>New Average Price: Your updated cost basis - the price the asset needs to reach for break-even</li>
      <li>Total Units: Combined holdings after both purchases</li>
      <li>Total Cost: Complete capital at risk in this position</li>
    </ul>
   
    <h2>Best Practices</h2>
    <p>Use this tool before executing trades to preview outcomes at different price levels. Save results or take screenshots for record-keeping. Repeat the process each time you add to a position to maintain accurate tracking over multiple averaging events.</p>
   
    <p>For privacy and speed, all calculations happen directly in your browser with no data transmitted to servers.</p>
   
    <h2>Common Use Cases</h2>
    <p>This calculator shines during bear markets, corrections, or when accumulating favorite assets gradually. It helps remove guesswork and supports disciplined position management.</p>
   
    <p class="italic-note">Consistent use leads to better decision-making and clearer portfolio insight.</p>
  </article>
</div>

<style>
  /* Same styling as provided in the example - included in each post */
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }
  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }
  .prose {
    line-height: 1.8;
  }
  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }
  .prose h1, .prose h2{
    color: var(--accent-secondary);
  }
  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }
  .prose p {
    color: var(--text-primary);
  }
  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--text-primary);
  }
  .prose ul li::marker {
    color: var(--accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }
  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>