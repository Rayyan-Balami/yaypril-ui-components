<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from "vue";

defineProps<{ src: string; alt: string }>();
const img = useTemplateRef("img");
const loaded = ref(false);

function read() {
  if (!img.value) return;
  loaded.value = img.value.complete && img.value.naturalWidth > 0;
}
// A cached image has loaded by then.
onMounted(read);
</script>

<template>
  <img
    ref="img"
    :src="src"
    :alt="alt"
    data-slot="image"
    :data-loaded="loaded || undefined"
    class="opacity-0 transition-opacity duration-(--duration-fade) data-loaded:opacity-100 motion-reduce:transition-none"
    @load="read"
    @error="read"
  />
</template>
