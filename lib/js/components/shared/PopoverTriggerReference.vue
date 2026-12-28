<template>
	<primitive :ref="forwardRef" as-child v-bind="$attrs">
		<slot />
	</primitive>
</template>

<script setup lang="ts">
import { Primitive, useForwardExpose } from 'reka-ui';

defineOptions({ inheritAttrs: false });

// PopoverTrigger always supplies a native `type`, including undefined when `as`
// is a component. An undefined attr still wins over the reference's own value, so it
// would reset a `type` prop to its default or strip `type="button"` from a native
// button, turning it into a submit button inside a form. Consume it here, and keep the
// reference's own type, listeners and geometry via Reka's public Primitive.
defineProps<{ type?: string }>();

const { forwardRef } = useForwardExpose();
</script>
