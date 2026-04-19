import { Link } from "react-router-dom";

type Props = {
  /** Light mode: gold L + white OOMA (on dark hero). Dark mode: gold L + ink OOMA (on white header). */
  variant: "light" | "dark";
  className?: string;
};

export function Logo({ variant, className = "" }: Props) {
  const oomaClass = variant === "light" ? "text-white" : "text-looma-ink";

  return (
    <Link to="/" className={`flex items-center gap-0.5 ${className}`}>
      <span className="font-looma-script text-4xl leading-none text-looma-gold md:text-[2.75rem]">L</span>
      <span className={`font-display text-xl font-semibold tracking-[0.12em] ${oomaClass}`}>OOMA</span>
    </Link>
  );
}
