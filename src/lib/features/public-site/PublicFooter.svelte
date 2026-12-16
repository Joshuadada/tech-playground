<script lang="ts">
  import { Layers } from '@lucide/svelte'
</script>

<footer class="border-t border-slate-800/90 bg-slate-950 text-slate-400">
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 gap-8 md:grid-cols-12">
      <div class="space-y-3 md:col-span-5">
        <a href="/" class="inline-flex items-center gap-2.5 text-white">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-slate-950"
          >
            <Layers class="h-4.5 w-4.5 stroke-[2.25]" />
          </span>
          <span class="text-sm font-extrabold tracking-wider uppercase">Tech Playground</span>
        </a>
        <p class="max-w-sm text-xs leading-relaxed text-slate-400">
          An interactive, character-guided technology learning ecosystem built for young explorers,
          students, and curious beginners everywhere.
        </p>
        <p class="text-xs font-bold tracking-wider text-cyan-300 uppercase">
          Explore. Experiment. Create.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
        <div class="space-y-2.5">
          <p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">
            Platform
          </p>
          <ul class="space-y-1.5 text-xs">
            <li><a href="/home" class="transition-colors hover:text-cyan-300">Enter Playground</a></li>
            <li><a href="/explore" class="transition-colors hover:text-cyan-300">Explore Worlds</a></li>
            <li><a href="/playground" class="transition-colors hover:text-cyan-300">Laboratories</a></li>
            <li><a href="/projects" class="transition-colors hover:text-cyan-300">Guided Projects</a></li>
          </ul>
        </div>

        <div class="space-y-2.5">
          <p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">
            Worlds
          </p>
          <ul class="space-y-1.5 text-xs">
            <li><a href="/learn/programming" class="transition-colors hover:text-cyan-300">Programming</a></li>
            <li><a href="/learn/artificial-intelligence" class="transition-colors hover:text-cyan-300">AI & Machine Learning</a></li>
            <li><a href="/learn/data-science" class="transition-colors hover:text-cyan-300">Data Science</a></li>
            <li><a href="/learn/cybersecurity" class="transition-colors hover:text-cyan-300">Cybersecurity</a></li>
          </ul>
        </div>

        <div class="space-y-2.5">
          <p class="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">
            Information
          </p>
          <ul class="space-y-1.5 text-xs">
            <li><a href="/about" class="transition-colors hover:text-cyan-300">About</a></li>
            <li><a href="/privacy" class="transition-colors hover:text-cyan-300">Privacy</a></li>
            <li><a href="/terms" class="transition-colors hover:text-cyan-300">Terms</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mt-10 border-t border-slate-800/80 pt-6 text-xs text-slate-500">
      © {new Date().getFullYear()} Tech Playground. Free, interactive technology education.
    </div>
  </div>
</footer>
