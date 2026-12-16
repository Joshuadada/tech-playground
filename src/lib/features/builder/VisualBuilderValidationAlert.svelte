<script lang="ts">
  import { CheckCircle2, AlertTriangle, XCircle, Lightbulb } from '@lucide/svelte'
  import type { WorkflowValidationResult } from '../../engines/workflow/workflow-types'

  interface Props {
    validation: WorkflowValidationResult
  }

  const { validation }: Props = $props()
</script>

{#if validation.isValid && validation.config}
  <div class="rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-3.5 py-2">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
        <span class="text-xs font-semibold text-emerald-900">Valid Machine Learning Workflow</span>
      </div>
      <span
        class="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800"
      >
        Ready to Train
      </span>
    </div>

    {#if validation.warnings.length > 0}
      <div class="mt-2 space-y-1 border-t border-emerald-200/60 pt-2 text-xs">
        {#each validation.warnings as warning, i (i)}
          <div class="flex items-start gap-1.5 text-amber-900">
            <Lightbulb class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span>{warning}</span>
          </div>
        {/each}
      </div>
    {/if}
  </div>
{:else if validation.errors.length > 0}
  <div class="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
    <div class="flex items-start gap-3">
      <XCircle class="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
      <div class="min-w-0 flex-1">
        <h4 class="text-xs font-semibold text-rose-900">
          Workflow Configuration Incomplete ({validation.errors.length}
          {validation.errors.length === 1 ? 'issue' : 'issues'})
        </h4>

        <ul class="mt-2 space-y-2">
          {#each validation.errors as err, i (err.code + i)}
            <li class="rounded-lg border border-rose-100 bg-white/80 p-2.5 text-xs">
              <div class="font-semibold text-rose-950">{err.message}</div>
              <div class="mt-0.5 text-slate-600">{err.explanation}</div>
            </li>
          {/each}
        </ul>

        {#if validation.warnings.length > 0}
          <div
            class="mt-2.5 space-y-1 rounded-lg border border-amber-200 bg-amber-50/90 p-2 text-xs"
          >
            {#each validation.warnings as warning, i (i)}
              <div class="flex items-start gap-1.5 text-amber-900">
                <AlertTriangle class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>{warning}</span>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
