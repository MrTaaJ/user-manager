type ContainerProps = React.ComponentPropsWithoutRef<"div">;

declare interface AuthHeaderProps
  extends React.ComponentPropsWithoutRef<"div"> {
  title: string;
  subtitle: string;
}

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
