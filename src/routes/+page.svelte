<script>
  import { base } from '$app/paths';
  import { calculateAverageDown } from '$lib/calculator';
  import { fade, slide } from 'svelte/transition';

  let originalAmount = '';
  let originalPrice = '';
  let newAmount = '';
  let newPrice = '';
  let result = null;
  let error = '';

  function handleSubmit(event) {
    event.preventDefault();
    error = '';
    result = null;

    const oa = parseFloat(originalAmount);
    const op = parseFloat(originalPrice);
    const na = parseFloat(newAmount);
    const np = parseFloat(newPrice);

    try {
      // Ensure your lib/calculator.js is ready to handle these inputs
      result = calculateAverageDown(oa, op, na, np);
    } catch (err) {
      error = err.message;
    }
  }
</script>

<svelte:head>
  <title>Crypto Average Down Calculator | Precise Cost Basis Tool</title>
  <meta name="description" content="Free, privacy-focused calculator to compute your new average cost basis after averaging down in cryptocurrency. Instant client-side results with no data collection." />
  <meta property="og:title" content="Crypto Average Down Calculator | Precise Cost Basis Tool" />
  <meta property="og:description" content="Free, privacy-focused calculator to compute your new average cost basis after averaging down in cryptocurrency. Instant client-side results with no data collection." />
  <meta property="og:url" content="{base}/" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-7 text-center mb-5">
      <h1 class="display-4 fw-bold" style="color: var(--primary-color)">Maximize Your Entry</h1>
      <p class="lead text-muted">Calculate your new weighted average price instantly and make smarter trades.</p>
    </div>

    <div class="col-lg-6 mb-5">
      <div class="calculator-card">
        <h3 class="mb-4 fw-bold">Calculator</h3>
        <form on:submit={handleSubmit}>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="originalAmount" class="form-label small fw-bold text-uppercase">Holdings (Units)</label>
              <input type="number" class="form-control" id="originalAmount" bind:value={originalAmount} placeholder="e.g. 0.5" required min="0.0001" step="0.0001">
            </div>
            <div class="col-md-6 mb-3">
              <label for="originalPrice" class="form-label small fw-bold text-uppercase">Avg. Price ($)</label>
              <input type="number" class="form-control" id="originalPrice" bind:value={originalPrice} placeholder="e.g. 50000" required min="0.01" step="0.01">
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label for="newAmount" class="form-label small fw-bold text-uppercase">New Buy (Units)</label>
              <input type="number" class="form-control" id="newAmount" bind:value={newAmount} placeholder="e.g. 0.2" required min="0.0001" step="0.0001">
            </div>
            <div class="col-md-6 mb-3">
              <label for="newPrice" class="form-label small fw-bold text-uppercase">Current Price ($)</label>
              <input type="number" class="form-control" id="newPrice" bind:value={newPrice} placeholder="e.g. 42000" required min="0.01" step="0.01">
            </div>
          </div>
          
          <button type="submit" class="btn-bubbly w-100 mt-3 py-3 fw-bold">Calculate Average</button>
        </form>

        {#if error}
          <div class="alert alert-danger mt-4 rounded-4" in:fade>{error}</div>
        {/if}

        {#if result}
          <div class="mt-4 p-4 rounded-4" style="background: var(--accent-color); border: 2px dashed var(--primary-color)" in:slide>
            <h4 class="fw-bold mb-3" style="color: var(--primary-dark)">Results:</h4>
            <div class="d-flex justify-content-between mb-2">
              <span>New Average Price:</span>
              <span class="fw-bold text-success">${result.newAverage}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Total Units:</span>
              <span class="fw-bold">{result.totalUnits}</span>
            </div>
            <div class="d-flex justify-content-between">
              <span>Total Investment:</span>
              <span class="fw-bold">${result.totalCost}</span>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <hr class="my-5 opacity-25">

<!-- About Section -->
<section id="about" class="py-5">
  <div class="row align-items-center">
    <div class="col-md-6 order-md-2">
      <h2 class="fw-bold" style="color: var(--primary-color)">About the Crypto Average Down Calculator</h2>
      <p>The Crypto Average Down Calculator is a free, open-source, and completely client-side web tool designed specifically for cryptocurrency investors who employ the averaging down strategy. In volatile markets where prices can swing dramatically, knowing your exact cost basis after adding to a position is essential for informed decision-making. This tool provides instant, precise calculations without requiring accounts, subscriptions, or data transmission.</p>
      
      <p>Unlike many online financial calculators that collect user inputs or rely on servers, this utility runs entirely in your browser. All mathematical operations are performed locally using pure JavaScript, ensuring complete privacy and lightning-fast results. Whether you're managing Bitcoin, Ethereum, or any altcoin position, the calculator helps you understand how additional purchases at lower prices affect your overall average cost per unit.</p>
      
      <p>Averaging down is a powerful strategy when applied thoughtfully. By buying more of an asset during price declines, investors can lower their break-even point and position themselves for stronger returns when the market recovers. However, it requires accurate tracking of evolving cost basis across multiple entries. This tool eliminates guesswork by applying the standard weighted average formula: total invested capital divided by total units held.</p>
      
      <p>The calculator displays three key outputs: the new average price (your updated break-even), total units owned, and total capital committed. These metrics are crucial for assessing risk, planning future adds, and monitoring portfolio health. Built with simplicity and transparency in mind, the tool validates inputs client-side and rounds results appropriately for real-world usability—two decimals for prices and four for fractional crypto amounts.</p>
      
      <p>Privacy is a core principle. No cookies, analytics, or tracking technologies are used. Your inputs never leave your device, making this ideal for handling potentially sensitive financial data. The entire application is stateless and static, deployable anywhere, with all source code publicly available for verification.</p>
      
      <p>Whether you're a long-term holder navigating bear markets or an active trader accumulating during corrections, this calculator empowers you with mathematical clarity. It supports better position management without the risks associated with cloud-based tools.</p>
      
      <p>By providing reliable, instant computations in a secure environment, the Crypto Average Down Calculator helps investors focus on strategy rather than manual arithmetic—making averaging down more effective and less stressful.</p>
    </div>
    <div class="col-md-6 order-md-1 text-center">
      <div class="p-5 bg-light rounded-circle animate-float d-inline-block shadow-sm">
        <img src="{base}/AxelLab-Logo1.jpg" alt="Crypto Average Down Calculator Icon" width="150">
      </div>
    </div>
  </div>
</section>

<!-- How to Use Section -->
<section id="how-to" class="py-5 bg-white rounded-5 p-4 my-5 shadow-sm">
  <h2 class="fw-bold text-center mb-5" style="color: var(--primary-color)">How to Use the Crypto Average Down Calculator</h2>
  
  <p class="text-center lead mb-5">Follow these steps to instantly calculate your updated cost basis after adding to a cryptocurrency position.</p>
  
  <div class="row g-5">
    <div class="col-md-4 text-center">
      <div class="h1 fw-bold text-primary mb-3">1</div>
      <h4 class="fw-bold">Enter Your Original Position</h4>
      <p>Begin by inputting the details of your initial purchase. Fill in the <strong>Original Amount</strong> field with the quantity of cryptocurrency you first bought (e.g., 0.5 BTC or 50 ETH). Then enter the <strong>Original Price</strong> per unit you paid at that time. These values can include decimals—perfect for fractional coins and precise fiat pricing.</p>
      <p>This establishes your starting cost basis before any averaging down occurs.</p>
    </div>
    
    <div class="col-md-4 text-center">
      <div class="h1 fw-bold text-primary mb-3">2</div>
      <h4 class="fw-bold">Add Your New Purchase Details</h4>
      <p>Next, record the additional buy that lowers your average. Enter the <strong>New Amount</strong>—how many more units you purchased during the dip. Then input the <strong>New Price</strong> per unit, which should typically be lower than your original entry.</p>
      <p>The greater the discount and larger the additional buy relative to your original position, the more significant the reduction in your overall average cost.</p>
    </div>
    
    <div class="col-md-4 text-center">
      <div class="h1 fw-bold text-primary mb-3">3</div>
      <h4 class="fw-bold">Calculate and Review Results</h4>
      <p>Click the <strong>Calculate</strong> button to instantly see your updated position metrics. The tool displays:</p>
      <ul class="list-unstyled text-start mx-auto" style="max-width: 300px;">
        <li class="mb-2">→ <strong>New Average Price</strong>: Your revised break-even point</li>
        <li class="mb-2">→ <strong>Total Units</strong>: Combined holdings after both purchases</li>
        <li class="mb-2">→ <strong>Total Cost</strong>: Full capital invested across entries</li>
      </ul>
      <p class="mt-3">Results update without page reloads, and you can adjust inputs repeatedly to test different scenarios.</p>
    </div>
  </div>
  
  <div class="alert alert-info mt-5 text-center">
    <p class="mb-0"><strong>Tip:</strong> Use this tool before executing trades to preview how different buy sizes and price levels will affect your average. Plan multi-stage averaging strategies with confidence.</p>
  </div>
  
  <p class="text-center mt-4">All calculations are performed securely in your browser—no data is sent anywhere. Repeat the process each time you add to a position for accurate ongoing tracking.</p>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-5 mb-5">
  <h2 class="fw-bold mb-5 text-center" style="color: var(--primary-color)">Frequently Asked Questions</h2>
  
  <div class="accordion border-0" id="faqAccordion">
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
          What exactly does "averaging down" mean in cryptocurrency investing?
        </button>
      </h2>
      <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Averaging down is an investment strategy where you purchase additional units of a cryptocurrency after its price has declined from your initial entry. This increases your total holdings while lowering the average price paid per unit. The goal is to reduce your break-even point, making recovery easier when prices rise again. It reflects conviction in an asset's long-term value despite short-term volatility.
        </div>
      </div>
    </div>
    
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
          Is my data private and secure when using this calculator?
        </button>
      </h2>
      <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Yes—completely. This tool is 100% client-side with zero data collection. All inputs and calculations occur exclusively in your browser using JavaScript. Nothing is transmitted to servers, stored in cookies, or tracked via analytics. Your position details never leave your device, ensuring full privacy even for sensitive financial information.
        </div>
      </div>
    </div>
    
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
          Can I use this for multiple averaging down events?
        </button>
      </h2>
      <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Absolutely. Treat each new purchase as a separate calculation. Use the previous result's "New Average Price" and "Total Units" as inputs for the next averaging event (setting them as the new "Original" values). This allows accurate tracking across multiple staged buys during extended downturns.
        </div>
      </div>
    </div>
    
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
          Does the calculator account for trading fees or taxes?
        </button>
      </h2>
      <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          No. This tool focuses purely on core cost basis mathematics using entered prices and quantities. It does not include exchange fees, network gas costs, withdrawal charges, or tax implications. For precise profit/loss reporting, add fees manually to your price inputs or use dedicated accounting software.
        </div>
      </div>
    </div>
    
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
          Is averaging down a safe strategy?
        </button>
      </h2>
      <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          It can be effective when applied to fundamentally strong assets with temporary price declines, but it carries risks. Further price drops increase total losses since more capital is committed. Always use proper position sizing, maintain diversification, and only average down into projects you thoroughly believe in long-term. Never invest more than you can afford to lose.
        </div>
      </div>
    </div>
    
    <div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
          Why choose this calculator over others?
        </button>
      </h2>
      <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          This tool prioritizes privacy, speed, and accuracy. No accounts needed, no data collected, instant results, open-source code, and offline-capable functionality. It's lightweight, mobile-friendly, and focused solely on delivering reliable averaging down math without unnecessary features or tracking.
        </div>
      </div>
    </div>
  </div>
</section>
</div>