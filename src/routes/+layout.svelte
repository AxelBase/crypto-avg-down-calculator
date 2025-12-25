<script>
  import '../app.css';
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  const paypalUsername = 'AxelLab427'; // Change this to your PayPal username
  const donationAmounts = [1, 3, 5, 10];
  let isDropdownOpen = false;

  function toggleDropdown() {
    isDropdownOpen = !isDropdownOpen;
  }

  function closeDropdown() {
    isDropdownOpen = false;
  }

  function clickOutside(node) {
    const handleClick = (event) => {
      if (node && !node.contains(event.target) && !event.defaultPrevented) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() {
        document.removeEventListener('click', handleClick, true);
      }
    };
  }

  const currentYear = new Date().getFullYear();
</script>

<header class="custom-navbar">
  <nav class="container d-flex justify-content-between align-items-center">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px; width: 40px;" />
        <span style="font-weight: 700; font-size: 1.5rem; color: var(--primary-color);">AxelBase</span>
      </a>

      <div class="position-relative ms-3" use:clickOutside on:click_outside={closeDropdown}>
        <button class="btn-bubbly d-flex align-items-center gap-2 py-2 px-3" on:click={toggleDropdown} style="font-size: 0.9rem;">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
          Buy me a coffee
        </button>

        {#if isDropdownOpen}
          <div class="dropdown-menu show p-2 mt-2 shadow-lg border-0" 
               transition:fly={{ y: -10, duration: 300 }}
               style="border-radius: 15px; position: absolute; left: 0;">
            <p class="small text-center text-muted mb-2">Select Amount</p>
            <div class="d-grid gap-2">
              {#each donationAmounts as amount}
                <a 
                  href="https://paypal.me/{paypalUsername}/{amount}" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="btn btn-outline-info border-0 rounded-pill"
                  on:click={closeDropdown}
                >
                  ${amount}
                </a>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>

    <ul class="nav gap-3 d-none d-lg-flex">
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

<footer class="releative bg-white border-top py-3 shadow-lg">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
    <p class="mb-0" style="color: var(--primary-color); font-weight: 500;">
      &copy; {currentYear} AxelBase Crypto Average Down Calculator
    </p>
    <div class="d-flex gap-4 mt-2 mt-md-0">
      <a href="{base}/privacy" class="text-decoration-none text-muted small">Privacy Policy</a>
      <a href="{base}/terms" class="text-decoration-none text-muted small">Terms of Service</a>
    </div>
  </div>
</footer>

<style>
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
  .dropdown-menu {
    min-width: 120px;
  }
</style>