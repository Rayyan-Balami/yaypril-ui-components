<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLImgAttributes } from "svelte/elements";

  let { class: className, ...props }: HTMLImgAttributes = $props();
  let img: HTMLImageElement;
  let loaded = $state(false);

  function read() {
    loaded = img.complete && img.naturalWidth > 0;
  }
  // A cached image has loaded by then.
  onMount(read);
</script>

<img
  {...props}
  bind:this={img}
  onload={read}
  onerror={read}
  data-slot="image"
  data-loaded={loaded || undefined}
  class={[
    "opacity-0 transition-opacity duration-(--duration-fade)",
    "data-loaded:opacity-100 motion-reduce:transition-none",
    className,
  ]}
/>
