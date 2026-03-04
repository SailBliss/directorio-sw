import Image from "next/image";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Recurso 2.svg";

type LogoPlaceholderProps = {
  className?: string;
};

export default function LogoPlaceholder({ className }: LogoPlaceholderProps) {
  return (
    <div className="flex h-9 w-full items-center justify-center overflow-hidden">
      <Image
        src={Logo}
        alt="Logo"
        className={cn("h-9 w-full object-contain", className)}
        priority
      />
    </div>
  );
}
