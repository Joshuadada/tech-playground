<script lang="ts">
  import { Sparkles, ArrowRight, Blocks } from '@lucide/svelte'
  import { navigationStore } from '../../stores/navigation.svelte'
  import Button from '../../components/ui/Button.svelte'
  import Badge from '../../components/ui/Badge.svelte'
</script>

<div
  class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-800 p-6 text-white shadow-md sm:p-8"
>
  <!-- Background subtle pattern -->
  <div
    class="pointer-events-none absolute -top-12 -right-12 h-64 w-64 rounded-full bg-white/5 blur-2xl"
  ></div>
  <div
    class="pointer-events-none absolute right-1/4 -bottom-12 h-48 w-48 rounded-full bg-blue-400/10 blur-xl"
  ></div>

  <div class="relative z-10 max-w-3xl">
    <div class="flex items-center gap-2">
      <Badge variant="neutral" class="border-white/20 bg-white/15 text-white">
        <Sparkles class="h-3 w-3" />
        Secondary School AI Curriculum (Ages 13–18)
      </Badge>
    </div>

    <h2 class="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
      Welcome to your AI Playground
    </h2>

    <p class="mt-2 max-w-2xl text-sm leading-relaxed font-normal text-blue-100 sm:text-base">
      Explore how artificial intelligence actually works through interactive simulations, visual
      block pipelines, and data experiments-no prior coding or advanced calculus needed.
    </p>

    <div class="mt-6 flex flex-wrap items-center gap-3">
      <Button
        variant="secondary"
        size="md"
        class="bg-white font-semibold text-blue-700 hover:bg-blue-50"
        onclick={() => navigationStore.navigate('learning')}
      >
        <span>Explore Curriculum</span>
        <ArrowRight class="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="md"
        class="text-white hover:bg-white/10 hover:text-white"
        onclick={() => navigationStore.navigate('builder')}
      >
        <Blocks class="h-4 w-4" />
        <span>Launch Visual Builder</span>
      </Button>
    </div>
  </div>
</div>
