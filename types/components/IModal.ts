export interface IModalProps {
  size?: "sm" | "md" | "lg";
  title?: string;
  footerButtonText?: string;
}

export interface IModalEmits {
  (e: "close", from?: string): void;
}
