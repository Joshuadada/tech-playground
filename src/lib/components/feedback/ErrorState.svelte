<script lang="ts">
  import { AlertCircle, RotateCcw } from '@lucide/svelte'
  import Button from '../ui/Button.svelte'
  import { cn } from '../../utils/cn'

  interface Props {
    title?: string
    message: string
    onRetry?: () => void
    class?: string
  }

  const {
    title = 'Something went wrong',
    message,
    onRetry,
    class: className = '',
  }: Props = $props()
</script>

<div
  role="alert"
  class={cn(
    'flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/50 p-6 text-center sm:p-10',
    className
  )}
>
  <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
    <AlertCircle class="h-6 w-6" />
  </div>

  <h3 class="text-base font-semibold text-red-900">{title}</h3>
  <p class="mt-1 max-w-md text-sm leading-relaxed text-red-700">
    {message}
  </p>

  {#if onRetry}
    <div class="mt-5">
      <Button variant="outline" size="sm" onclick={onRetry}>
        <RotateCcw class="h-4 w-4" />
        Try Again
      </Button>
    </div>
  {/if}
</div>
