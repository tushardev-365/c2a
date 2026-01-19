import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "navPhone" | "heroCta";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition active:scale-[0.98]",
        "text-sm font-semibold",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20",
        variant === "primary" && "bg-white px-5 py-2.5 text-black hover:opacity-90",
        variant === "outline" &&
          "border border-black/15 bg-transparent px-5 py-2.5 text-black hover:bg-black/5",
        variant === "navPhone" &&
          "bg-[#0B4A87] px-5 py-3 text-white shadow-sm hover:opacity-95",
        variant === "heroCta" &&
          "bg-[#FFB800] px-5 py-3 text-[#0B2E59] shadow-sm hover:brightness-95",
        className
      )}
      {...props}
    />
  );
}
