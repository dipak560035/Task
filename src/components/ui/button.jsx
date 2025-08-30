
import { cn } from "../../utils";

/**
 * Button component
 * Props:
 * - variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
 * - size: "default" | "sm" | "lg" | "icon"
 * - onClick: function called on click
 * - className: extra classes
 * - children: button text or content
 */
export function Button({
  variant = "default",
  size = "default",
  onClick,
  className,
  children,
  ...props
}) {
  // Define styles for variants
  const variantClasses = {
    default: "bg-blue-500 text-white hover:bg-blue-600",
    destructive: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-gray-500 text-gray-800 hover:bg-gray-100",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    ghost: "bg-transparent text-gray-800 hover:bg-gray-100",
    link: "text-blue-500 underline hover:text-blue-600",
  };

  // Define styles for sizes
  const sizeClasses = {
    default: "px-4 py-2",
    sm: "px-2 py-1 text-sm",
    lg: "px-6 py-3 text-lg",
    icon: "p-2 w-10 h-10",
  };

  const classes = cn(
    "rounded-md font-medium transition-colors",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
