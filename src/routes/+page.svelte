<script lang="ts">
  import PublicNavigation from '$lib/features/public-site/PublicNavigation.svelte'
  import HeroSection from '$lib/features/public-site/HeroSection.svelte'
  import PipIntroduction from '$lib/features/public-site/PipIntroduction.svelte'
  import TechnologyWorldsSection from '$lib/features/public-site/TechnologyWorldsSection.svelte'
  import InteractiveDiscovery from '$lib/features/public-site/InteractiveDiscovery.svelte'
  import LearningJourney from '$lib/features/public-site/LearningJourney.svelte'
  import TechverseShowcase from '$lib/features/public-site/TechverseShowcase.svelte'
  import CreatorStudioShowcase from '$lib/features/public-site/CreatorStudioShowcase.svelte'
  import FinalCallToAction from '$lib/features/public-site/FinalCallToAction.svelte'
  import PublicFooter from '$lib/features/public-site/PublicFooter.svelte'
</script>

<svelte:head>
  <title>Tech Playground - Explore Technology, Experiment & Build Real Skills</title>
  <meta
    name="description"
    content="An interactive, anime-inspired technology learning universe. Explore Programming, AI & Machine Learning, Data Science, and Cybersecurity through live browser labs and guided missions."
  />
  <meta
    property="og:title"
    content="Tech Playground - Your World. Your Ideas. Your Future."
  />
  <meta
    property="og:description"
    content="Explore technology, experiment with real in-browser labs, build practical skills and discover what you can create."
  />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="/images/nexus-hero-city.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="min-h-screen bg-slate-950 font-sans text-white antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
  <a href="#landing-main" class="skip-link">Skip to main content</a>
  <PublicNavigation />

  <main id="landing-main" tabindex="-1">
    <HeroSection />
    <PipIntroduction />
    <TechnologyWorldsSection />
    <InteractiveDiscovery />
    <LearningJourney />
    <TechverseShowcase />
    <CreatorStudioShowcase />
    <FinalCallToAction />
  </main>

  <PublicFooter />
</div>
