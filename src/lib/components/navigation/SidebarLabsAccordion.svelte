<script lang="ts">
  import { ChevronDown, FlaskConical } from '@lucide/svelte'
  import { LABORATORY_LINKS } from '$lib/platform/sidebar-config'
  import { cn } from '$lib/utils/cn'

  interface Props {
    pathname: string
    isOpen: boolean
    collapsed?: boolean
    ontoggle: () => void
    onNavigate?: () => void
  }

  const { pathname, isOpen, collapsed = false, ontoggle, onNavigate }: Props = $props()

  const cleanPath = $derived(pathname.replace(/\/+$/, '') || '/')
  const isAnyLabActive = $derived(
    cleanPath === '/playground' || cleanPath.startsWith('/playground/')
  )
</script>

{#if collapsed}
  <a
    href="/playground"
    onclick={() => onNavigate?.()}
    aria-current={isAnyLabActive ? 'page' : undefined}
    aria-label="Laboratories"
    title="Laboratories - 6 interactive labs"
    class={cn(
      'group relative flex items-center justify-center rounded-xl px-2 py-2.5 text-sm font-medium transition-all duration-150 motion-reduce:transition-none',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
      isAnyLabActive
        ? 'bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30'
        : 'text-slate-300 hover:bg-slate-900/90 hover:text-white'
    )}
  >
    {#if isAnyLabActive}
      <span
        class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400"
        aria-hidden="true"
      ></span>
    {/if}
    <FlaskConical
      class={cn(
        'h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none',
        isAnyLabActive ? 'text-cyan-300' : 'text-slate-400 group-hover:text-cyan-300'
      )}
    />
    <span
      role="tooltip"
      class="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl group-hover:block group-focus-visible:block"
    >
      Laboratories <span class="ml-1 text-cyan-300">(6 labs)</span>
    </span>
  </a>
{:else}
  <div class="space-y-1">
    <button
      type="button"
      onclick={ontoggle}
      aria-expanded={isOpen}
      aria-controls="sidebar-laboratories-submenu"
      class={cn(
        'group relative flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 motion-reduce:transition-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
        isAnyLabActive
          ? 'bg-cyan-500/15 font-semibold text-white ring-1 ring-cyan-400/30'
          : 'text-slate-300 hover:bg-slate-900/90 hover:text-white'
      )}
    >
      {#if isAnyLabActive}
        <span
          class="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-cyan-400"
          aria-hidden="true"
        ></span>
      {/if}

      <span class="flex min-w-0 items-center gap-3">
        <FlaskConical
          class={cn(
            'h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none',
            isAnyLabActive ? 'text-cyan-300' : 'text-slate-400 group-hover:text-cyan-300'
          )}
        />
        <span class="truncate leading-tight">Laboratories</span>
      </span>

      <ChevronDown
        class={cn(
          'h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 motion-reduce:transition-none',
          isOpen && 'rotate-180 text-cyan-300'
        )}
      />
    </button>

    {#if isOpen}
      <ul
        id="sidebar-laboratories-submenu"
        class="ml-5 space-y-0.5 border-l border-slate-800 pl-3"
      >
        {#each LABORATORY_LINKS as lab (lab.id)}
          {@const isLabActive = cleanPath === lab.href}
          <li>
            <a
              href={lab.href}
              onclick={() => onNavigate?.()}
              aria-current={isLabActive ? 'page' : undefined}
              class={cn(
                'flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 motion-reduce:transition-none',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                isLabActive
                  ? 'bg-cyan-500/20 font-semibold text-cyan-200'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
              )}
            >
              <span class="truncate">{lab.label}</span>
              {#if isLabActive}
                <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true"
                ></span>
              {/if}
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
{/if}
