import Image from "next/image";

import { brandLogo } from "@/config/brand.config";

export const AuthLogo = () => (
  <div className="mb-2 flex justify-center">
    <Image
      src={brandLogo.src}
      alt={brandLogo.alt}
      width={brandLogo.width}
      height={brandLogo.height}
      priority
      className="h-10 w-auto"
    />
  </div>
);