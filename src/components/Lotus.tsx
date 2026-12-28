import Image from "next/image";

type LotusVariant = "light" | "gold" | "dark";

const srcMap: Record<LotusVariant, string> = {
  light: "/images/brand/LogoNew.png",
  gold: "/images/brand/VimanaLogoNew.png",
  dark: "/images/brand/lotus.jpg",
};

export default function Lotus({
  size = 600,
  className = "",
  spin = true,
  variant = "light",
}: {
  size?: number;
  className?: string;
  spin?: boolean;
  variant?: LotusVariant;
}) {
  return (
    <Image
      src={srcMap[variant]}
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={`rounded-full ${variant === "dark" ? "mix-blend-multiply" : ""} ${spin ? "spin-slow" : ""} ${className}`}
    />
  );
}
