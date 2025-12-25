<!-- src/routes/terms/+page.svelte -->

<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Crypto Average Down Calculator</title>
  <meta name="description" content="Review the Terms and Conditions for using the Crypto Average Down Calculator, including disclaimers about financial advice." />
  <meta property="og:title" content="Terms and Conditions | Crypto Average Down Calculator" />
  <meta property="og:description" content="Review the Terms and Conditions for using the Crypto Average Down Calculator, including disclaimers about financial advice." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: December 25, 2025</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Crypto Average Down Calculator</strong> (the "Tool"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Tool. We reserve the right to update these terms at any time, and continued use constitutes acceptance of changes.</p>

    <h2>2. Description of Service</h2>
    <p>The Tool is a free, client-side web application that performs simple mathematical calculations to determine a new average cost basis after additional cryptocurrency purchases. All processing occurs locally in your browser with no data transmission to servers.</p>

    <h2>3. No Financial Advice</h2>
    <p><strong>Important Disclaimer:</strong> The Crypto Average Down Calculator provides <em>mathematical computations only</em> and does not constitute financial, investment, or trading advice. Results are purely informational and based solely on user-provided inputs. Cryptocurrency markets are highly volatile, and past performance is not indicative of future results. You are solely responsible for your investment decisions.</p>

    <h2>4. User Responsibilities</h2>
    <ul>
      <li>Provide accurate input data for meaningful results</li>
      <li>Use the Tool only for lawful purposes</li>
      <li>Understand that calculations are estimates and subject to user error</li>
      <li>Conduct independent research before making investment decisions</li>
    </ul>

    <h2>5. Accuracy and Limitations</h2>
    <p>While we strive for computational accuracy, the Tool is provided "as is" without warranties of any kind. Rounding, floating-point precision, or extreme values may affect results. The Tool does not account for fees, taxes, slippage, or other real-world trading factors.</p>

    <h2>6. Intellectual Property</h2>
    <p>The Tool's code, design, and content are open-source and available on GitHub under a permissive license. You may fork, modify, or redistribute according to the license terms, but commercial use must retain attribution.</p>

    <h2>7. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, or consequential damages arising from use of the Tool, including but not limited to financial losses from investment decisions influenced by calculations.</p>

    <h2>8. Indemnification</h2>
    <p>You agree to indemnify and hold harmless the developers and hosting providers from any claims resulting from your use of the Tool.</p>

    <h2>9. Termination</h2>
    <p>We may restrict access to the Tool at any time without notice.</p>

    <h2>10. Governing Law</h2>
    <p>These terms shall be governed by international copyright and open-source licensing principles.</p>

    <p class="italic-note">Use this Tool responsibly as part of a broader, informed investment strategy.</p>
  </article>
</div>

<style>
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
  .prose h1, .prose h2 {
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