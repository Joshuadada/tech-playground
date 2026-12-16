<script lang="ts">
  import { cn } from '../../utils/cn'

  interface Props {
    message?: string
    class?: string
  }

  const { message = 'Loading AI simulation environment...', class: className = '' }: Props =
    $props()
</script>

<div
  role="status"
  aria-live="polite"
  class={cn('flex flex-col items-center justify-center p-8 text-center sm:p-12', className)}
>
  <div class="h-9 w-9 animate-spin rounded-full border-3 border-blue-200 border-t-blue-600"></div>
  <p class="mt-4 text-sm font-medium text-slate-600">{message}</p>
</div>
