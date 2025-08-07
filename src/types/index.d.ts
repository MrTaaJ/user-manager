type ContainerProps = React.ComponentPropsWithoutRef<"div">;

declare interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "error";
}

declare interface SubmitButtonProps extends ButtonProps {
  isLoading: boolean;
}

declare interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  error?: boolean;
}

declare interface TextareaProps
  extends React.ComponentPropsWithoutRef<"textarea"> {
  error?: boolean;
}
