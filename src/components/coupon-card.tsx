import { Tag } from "lucide-react";

/**
 * Card informativo do cupom NATALDANIU.
 * O cupom é aplicado automaticamente no checkout — o card apenas comunica isso.
 */
export default function CouponCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full rounded-2xl border-l-[10px] border-[oklch(0.42_0.19_25)] bg-[oklch(0.965_0.015_15)] p-4 text-left shadow-elegant sm:p-7 ${className}`}
    >
      <div className="flex items-center gap-3 sm:gap-6">
        <Tag
          className="h-7 w-7 flex-none text-[oklch(0.25_0.02_25)] sm:h-11 sm:w-11"
          strokeWidth={1.75}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="text-base font-bold leading-snug text-[oklch(0.25_0.02_25)] text-balance sm:text-xl md:text-2xl">
            Cupom de desconto{" "}
            <span className="text-[oklch(0.48_0.21_25)]">NATALDANIU</span> já aplicado
            diretamente no checkout!
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[oklch(0.45_0.02_25)] sm:text-[15px]">
            Válido por tempo limitado · Desconto aplicado de forma automática ao finalizar a compra.
          </p>
        </div>
      </div>
    </div>
  );
}
