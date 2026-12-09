<template>
  <base-form-radio :group="group" :value="value" :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)">
    <span class="options__value">
      {{ title }} <b>{{ +price ? `${ price } ₽` : 'бесплатно' }}</b>
    </span>
  </base-form-radio>
</template>

<script>
import BaseFormRadio from '@/components/BaseFormRadio.vue';

export default {
  components: { BaseFormRadio },
  emits: ['update:modelValue'],
  props: ['title', 'price', 'group', 'value', 'modelValue'],
}
</script>
