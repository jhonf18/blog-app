<template>
  <label
    v-if="label !== ''"
    :for="inputId"
    class="font-medium text-sm mb-1 ml-1 text-gray-600"
  >
    {{ label }}
  </label>
  <div class="relative">
    <template v-if="label !== ''">
      <div>
        <input
          :id="inputId"
          :value="modelValue"
          :required="required"
          :disabled="disabled"
          :type="type"
          :name="name"
          :placeholder="placeholder"
          class="px-4 border border-gray-300 w-full rounded focus:outline-none focus:border-gray-400"
          :class="{
            'py-2.5 text-sm': size === 'md',
            'py-4 text-base': size === 'lg',
          }"
          @input="onInput"
          @keydown="emit('keyDown')"
          @keyup="emit('keyUp')"
          @keydown.enter="emit('keyDownEnter')"
        />
      </div>
    </template>
    <template v-else>
      <div class="flex w-full">
        <label class="w-full">
          <input
            :name="name"
            :id="inputId"
            :value="modelValue"
            :disabled="disabled"
            :required="required"
            :autocomplete="autocomplete"
            :type="type"
            :placeholder="placeholder"
            class="px-4 w-full rounded border border-gray-300 focus:outline-none focus:border-gray-400"
            :class="{
              'py-2.5 text-sm': size === 'md',
              'py-4 text-base': size === 'lg',
            }"
            @input="onInput"
            @keydown="emit('keyDown')"
            @keyup="emit('keyUp')"
          />
        </label>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { IInputEmits, IInputProps } from "~/types/components/IInput";

const {
  modelValue,
  label,
  autocomplete,
  inputId,
  type,
  placeholder,
  required,
  size,
  disabled,
  name,
} = withDefaults(defineProps<IInputProps>(), {
  label: "",
  autocomplete: "on",
  type: "text",
  placeholder: "",
  required: false,
  size: "md",
  disabled: false,
  name: "input-name",
});

const emit = defineEmits<IInputEmits>();

const onInput = (e: any) => {
  emit("update:modelValue", e.target.value);
};
</script>

<style scoped lang="postcss"></style>
