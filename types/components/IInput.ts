export interface IInputProps {
  modelValue: string;
  autocomplete?: "on" | "off";
  inputId: string;
  type: "text" | "number" | "email" | "url" | "password" | "search";
  placeholder?: string;
  required?: boolean;
  label: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  name?: string;
}

export interface IInputEmits {
  (e: "update:modelValue", value: string): void;
  (e: "keyDown"): void;
  (e: "keyUp"): void;
  (e: "keyDownEnter"): void;
}
