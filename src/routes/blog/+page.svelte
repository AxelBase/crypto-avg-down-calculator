<!-- src/routes/blog/+page.svelte -->

<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { href: '/blog/posts/post1', title: 'What is Averaging Down in Crypto?', description: 'A clear introduction to the averaging down strategy and how it helps reduce your cost basis during market dips.' },
    { href: '/blog/posts/post2', title: 'The Math Behind the Average Down Calculator', description: 'Understand the precise formula used to compute new average price, total units, and total invested amount.' },
    { href: '/blog/posts/post3', title: 'How to Use This Calculator: Step-by-Step Guide', description: 'A beginner-friendly walkthrough of entering original and new purchase details to get instant results.' },
    { href: '/blog/posts/post4', title: 'Calculating Your New Break-Even Price', description: 'Learn how averaging down lowers the price at which your position returns to profitability.' },
    { href: '/blog/posts/post5', title: 'Averaging Down vs. Dollar-Cost Averaging (DCA)', description: 'Key differences between reactive dip-buying and scheduled regular investments in cryptocurrency.' },
    { href: '/blog/posts/post6', title: 'Real-World Examples with Bitcoin and Altcoins', description: 'Practical scenarios showing how averaging down works in volatile crypto markets.' },
    { href: '/blog/posts/post7', title: 'Risks and Best Practices for Averaging Down', description: 'Essential guidelines to avoid common pitfalls while using this loss mitigation strategy.' },
  ];
</script>

<svelte:head>
  <title>Blog | Crypto Average Down Insights</title>
  <meta name="description" content="In-depth articles, guides, and technical explanations about the Crypto Average Down Calculator and averaging down strategies in cryptocurrency." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: Crypto Average Down Insights</h1>
    <p class="subtitle">
      Dive into technical guides, practical examples, and strategic insights on using the Crypto Average Down Calculator to manage positions and mitigate losses in cryptocurrency markets.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article &rarr;</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 2rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
  }

  .subtitle {
    font-size: 1.1rem;
    color: var(--text-secondary);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-title {
    font-size: 1.25rem;
    color: var(--accent-secondary);
    margin-bottom: 0.75rem;
  }

  .post-description {
    color: var(--text-secondary);
    flex-grow: 1;
    margin-bottom: 1rem;
  }

  .read-more {
    color: var(--accent-primary);
    font-weight: 600;
    align-self: flex-start;
    transition: var(--transition-fast);
  }

  .post-card:hover .read-more {
    transform: translateX(5px);
  }
</style>