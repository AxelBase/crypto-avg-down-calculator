<!-- src/routes/privacy/+page.svelte -->

<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Crypto Average Down Calculator</title>
  <meta name="description" content="Read our Privacy Policy to understand how the Crypto Average Down Calculator protects your privacy with zero data collection." />
  <meta property="og:title" content="Privacy Policy | Crypto Average Down Calculator" />
  <meta property="og:description" content="Read our Privacy Policy to understand how the Crypto Average Down Calculator protects your privacy with zero data collection." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: December 25, 2025</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Crypto Average Down Calculator</strong>, a free, client-side web utility that helps cryptocurrency investors calculate their new average cost basis after purchasing additional units at lower prices. This tool operates entirely in your browser with a <strong>strict privacy-first approach</strong>. We do not collect, store, transmit, or process any personal data or user inputs. This Privacy Policy explains our practices in clear terms so you can use the calculator with complete confidence.</p>

    <h2>2. No Data Collection</h2>
    <p>The calculator is designed to function without gathering any information from users. Specifically, we do not collect:</p>
    <ul>
      <li><strong>Personal information</strong> such as names, email addresses, wallet addresses, or IP addresses</li>
      <li><strong>Usage data</strong> including browser details, device type, operating system, or location</li>
      <li><strong>Input data</strong> – all amounts, prices, and calculation results remain exclusively on your device</li>
      <li><strong>Analytics or tracking data</strong> – no cookies, pixels, fingerprints, or third-party analytics tools are used</li>
    </ul>
    <p>Because every calculation happens locally via JavaScript, <strong>nothing leaves your browser</strong>.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the Crypto Average Down Calculator:</p>
    <ul>
      <li>All mathematical computations are performed instantly in your browser</li>
      <li>Results are displayed immediately without any server requests</li>
      <li>No data is uploaded, downloaded, or shared with external services</li>
      <li>Temporary values exist only in browser memory and are cleared on page refresh or closure</li>
    </ul>
    <p>This fully <strong>offline-capable design</strong> ensures maximum privacy, especially valuable when handling sensitive financial figures.</p>

    <h2>4. Third-Party Services</h2>
    <p>We do not integrate advertising networks, analytics providers, or any external services that could track users. The site uses only static assets and minimal open-source libraries loaded via CDN for performance, but these do not collect or transmit user data.</p>

    <h2>5. Cookies and Tracking</h2>
    <p>The Crypto Average Down Calculator <strong>does not use cookies</strong>, local storage persistence, session storage beyond the current page, or any tracking technologies. Your experience is completely <em>stateless</em>.</p>

    <h2>6. Security Considerations</h2>
    <p>Since no data is transmitted or stored on our end, the primary security responsibility lies with your device and browser. We recommend using up-to-date browsers and secure connections when accessing financial tools.</p>

    <h2>7. Children's Privacy</h2>
    <p>The tool is not directed at children under 13. We do not knowingly collect any information from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may occasionally update this Privacy Policy. Any changes will be reflected on this page with an updated effective date.</p>

    <h2>9. Contact</h2>
    <p>For questions about this Privacy Policy, please open an issue on our public GitHub repository.</p>

    <p class="italic-note">Your privacy is our priority. By using this calculator, you acknowledge our <strong>zero-data-collection commitment</strong>.</p>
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