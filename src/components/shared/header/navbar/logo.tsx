
import Link from "next/link";
import Image from "next/image";

import { brandLogo } from "@/config/brand.config";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="Wikendia homepage"
      className="flex w-fit items-center gap-0.5"
    >
      <Image
        src={brandLogo.src}
        alt=""
        width={brandLogo.width}
        height={brandLogo.height}
        priority
        className="h-14 w-auto object-contain"
      />

      <span className="font-sans text-[22px] font-bold leading-none tracking-[-0.6px] text-brand-500">
        wikendia
      </span>
    </Link>
  );
}
