import Image from "next/image";

import { strings } from "@/lib/strings";

/** Wave, the UGM, KKN-PPM UGM, and Butta Bulaeng logo row, and the credit line on every page. */
export function SiteFooter() {
  return (
    <footer className="mt-8 px-5 pb-7 text-center text-muted-foreground">
      <div className="wave mb-3.5" aria-hidden />
      <Image
        src="/visuals/logo-mitra.png"
        alt="Universitas Gadjah Mada, KKN-PPM UGM, dan KKN Butta Bulaeng"
        width={608}
        height={117}
        className="mx-auto h-auto w-76 max-w-[86%]"
      />
      <p className="mx-auto mt-2 max-w-2xl">{strings.footerCredit}</p>
    </footer>
  );
}
