<template>
  <button
    type="button"
    :class="buttonClasses"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <span>
      {{ label || $slots.default?.() }}
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v),
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'danger'].includes(v),
  },
});

const emit = defineEmits(['click']);

const buttonClasses = computed(() => {
  const base = [
    'inline-flex items-center justify-center',
    'font-medium',
    'rounded-md',
    'border border-transparent',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'transition-all duration-150 ease-in-out',
    'shadow-sm',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ];

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const variantClasses = {
    primary: [
      'bg-blue-600 text-white',
      'hover:bg-blue-700',
      'active:bg-blue-800',
      'focus:ring-blue-500',
    ],
    secondary: [
      'bg-gray-100 text-gray-800',
      'hover:bg-gray-200',
      'active:bg-gray-300',
      'focus:ring-gray-400',
    ],
    danger: [
      'bg-red-600 text-white',
      'hover:bg-red-700',
      'active:bg-red-800',
      'focus:ring-red-500',
    ],
  };

  return [...base, sizeClasses[props.size], ...variantClasses[props.variant]].join(' ');
});
</script>
