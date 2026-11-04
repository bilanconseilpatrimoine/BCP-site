import Image from "next/image";

type LogoSize = "sm" | "md" | "lg";

const SIZE_MAP: Record<LogoSize, string> = {
  sm: "h-8",
  md: "h-14",
  lg: "h-16",
};

export const Logo = ({ size = "md", priority = false, className = "" }: { size?: LogoSize; priority?: boolean; className?: string }) => (
  <Image
    src="/logos/Logo_BCP_complet_transparent.png"
    alt="Bilan Conseil Patrimoine"
    width={879}
    height={211}
    priority={priority}
    className={["w-auto shrink-0", SIZE_MAP[size], className].join(" ")}
  />
);

export default Logo;
