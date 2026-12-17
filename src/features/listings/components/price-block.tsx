import { formatMoney, getDiscountPercent } from "@/lib/utils/money";

type PriceBlockProps = { price: number; listPrice?: number | null; unit?: string };

export const PriceBlock = ({ price, listPrice, unit = "per night" }: PriceBlockProps) => (
  <div>
    <p className="flex flex-wrap items-baseline gap-x-1.5">
      <span className="text-lg font-semibold text-ink-900">{formatMoney(price)}</span>
      <span className="text-xs text-ink-500">{unit}</span>
    </p>

    {listPrice && getDiscountPercent(price, listPrice) > 0 && (
      <p className="text-xs text-ink-500">
        Was <del>{formatMoney(listPrice)}</del>
      </p>
    )}
  </div>
);