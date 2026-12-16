<script lang="ts">
  import {
    ArrowRight,
    Blocks,
    Code2,
    Database,
    FlaskConical,
    Network,
    ShieldCheck,
    CheckCircle2,
  } from '@lucide/svelte'
  import { PLAYGROUND_LABS, getDomainById } from '../../domains/registry'
  import { navigationStore } from '../../stores/navigation.svelte'
  import PageHeader from '../../components/ui/PageHeader.svelte'
  import Badge from '../../components/ui/Badge.svelte'
  import Button from '../../components/ui/Button.svelte'

  function getLabIcon(id: string) {
    if (id === 'lab-programming') return Code2
    if (id === 'lab-visual-ai') return Blocks
    if (id === 'lab-neural-explorer') return Network
    if (id === 'lab-training-lab') return FlaskConical
    if (id === 'lab-data-sql') return Database
    return ShieldCheck
  }

  function getAccent(accent: string) {
    switch (accent) {
      case 'teal':
        return {
          card: 'border-teal-200/90 hover:border-teal-300',
          iconBg: 'bg-teal-100 text-teal-700',
          badge: 'bg-teal-50 text-teal-800',
        }
      case 'purple':
        return {
          card: 'border-purple-200/90 hover:border-purple-300',
          iconBg: 'bg-purple-100 text-purple-700',
          badge: 'bg-purple-50 text-purple-800',
        }
      case 'sky':
        return {
          card: 'border-sky-200/90 hover:border-sky-300',
          iconBg: 'bg-sky-100 text-sky-700',
          badge: 'bg-sky-50 text-sky-800',
        }
      case 'amber':
        return {
          card: 'border-amber-200/90 hover:border-amber-300',
          iconBg: 'bg-amber-100 text-amber-800',
          badge: 'bg-amber-50 text-amber-900',
        }
      default:
        return {
          card: 'border-slate-200',
          iconBg: 'bg-slate-100 text-slate-700',
          badge: 'bg-slate-100 text-slate-700',
        }
    }
  }
</script>

<div class="space-y-6">
  <PageHeader
    title="Interactive Playgrounds"
    description="Experiment directly with real computational tools in your browser - trace live code, build neural networks, query tables with SQL, and test digital security."
  >
    {#snippet badge()}
      <Badge variant="info">
        <FlaskConical class="h-3 w-3" />
        {PLAYGROUND_LABS.length} Live Labs
      </Badge>
    {/snippet}
  </PageHeader>

  <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
    {#each PLAYGROUND_LABS as lab (lab.id)}
      {@const Icon = getLabIcon(lab.id)}
      {@const styles = getAccent(lab.accent)}
      {@const domain = getDomainById(lab.domainId)}

      <article
        class="flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm {styles.card}"
      >
        <div class="space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex h-11 w-11 items-center justify-center rounded-xl {styles.iconBg}">
              <Icon class="h-5.5 w-5.5" />
            </div>
            <span class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold {styles.badge}">
              {domain.shortName}
            </span>
          </div>

          <div>
            <h2 class="text-base font-bold text-slate-900">{lab.title}</h2>
            <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {lab.description}
            </p>
          </div>

          <ul class="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
            {#each lab.highlights as item (item)}
              <li class="flex items-center gap-2">
                <CheckCircle2 class="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            {/each}
          </ul>
        </div>

        <div class="mt-5 pt-2">
          <Button
            variant="primary"
            size="sm"
            class="w-full"
            onclick={() => navigationStore.navigate(lab.targetSection)}
          >
            <span>Launch {lab.shortTitle}</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </Button>
        </div>
      </article>
    {/each}
  </div>
</div>
