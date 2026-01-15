<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  const currentYear = new Date().getFullYear();

  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar">
  <nav class="container d-flex justify-content-between align-items-center">
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px; width: 40px;" />
        <span style="font-weight: 700; font-size: 1.5rem; color: var(--primary-color);">AxelBase</span>
      </a>

      <div class="position-relative ms-3" use:clickOutside on:click_outside={closeDropdown}>
        <button
          class="btn-bubbly d-flex align-items-center gap-2 py-2 px-3"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
            <line x1="6" y1="1" x2="6" y2="4" />
            <line x1="10" y1="1" x2="10" y2="4" />
            <line x1="14" y1="1" x2="14" y2="4" />
          </svg>
          <span class="d-none d-sm-inline">Buy me a coffee</span>
        </button>

        {#if isDropdownOpen}
          <div
            class="bmac-dropdown mt-2 shadow-lg"
            transition:fly={{ y: -10, duration: 250 }}
          >
            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$3</span> One Coffee
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$5</span> Two Coffees
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
            >
              <span class="amount">$10</span> Three Coffees
            </a>

            <a
              href="https://buymeacoffee.com/axelbase"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              target="_blank"
              rel="noopener"
              on:click={closeDropdown}
              class="custom-amount bitcoin-option"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav gap-3 d-none d-lg-flex align-items-center">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li><a class="btn-bubbly py-1 px-3" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="bg-white border-top py-3 shadow-lg">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
    <p class="mb-0" style="color: var(--primary-color); font-weight: 500;">
      © {currentYear} AxelBase Crypto Average Down Calculator
    </p>
    <div class="d-flex gap-4 mt-2 mt-md-0">
      <a href="{base}/privacy" class="text-decoration-none text-muted small">Privacy Policy</a>
      <a href="{base}/terms" class="text-decoration-none text-muted small">Terms of Service</a>
    </div>
  </div>
</footer>

<style>
  /* ── Buy Me a Coffee Dropdown ──────────────────────────────────────── */
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 240px;
    background: white;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(37, 109, 123, 0.12);
    box-shadow: 0 12px 32px rgba(37, 109, 123, 0.18);
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--text-dark);
    text-decoration: none;
    font-size: 0.96rem;
    transition: all 0.22s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--accent-color);
    color: var(--primary-color);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--primary-color);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--primary-color);
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    justify-content: center !important;
    padding: 14px 20px;
  }

  .bitcoin-option {
    background: linear-gradient(135deg, #f7931a11, #f7931a08);
    color: #f7931a;
    font-weight: 600;
  }

  .bitcoin-option:hover {
    background: linear-gradient(135deg, #f7931a22, #f7931a11);
    color: #e07b00;
  }

  /* Keep original nav link style from file 2 */
  .nav-link-custom {
    text-decoration: none;
    color: var(--text-dark);
    font-weight: 500;
    transition: color 0.3s ease;
    padding: 5px 10px;
  }

  .nav-link-custom:hover {
    color: var(--primary-color);
  }
</style>