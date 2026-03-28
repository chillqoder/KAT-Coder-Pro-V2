import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-full",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(204,255,0,0.4)]",
        secondary:
          "border border-white/20 text-white hover:border-primary hover:text-primary",
        ghost: "text-white/70 hover:text-white hover:bg-white/5",
        outline: "border border-primary text-primary hover:bg-primary hover:text-black",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
