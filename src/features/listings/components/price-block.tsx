import { formatMoney, formatMoneyParts, getDiscountPercent } from "@/lib/utils/money";

const SIZES = {
  sm: { number: "text-xl", percent: "text-xl", symbol: "text-xs" },
  lg: { number: "text-3xl", percent: "text-3xl", symbol: "text-sm" },
};

type PriceBlockProps = {
  price: number;
  listPrice?: number | null;
  unit?: string;
  size?: keyof typeof SIZES;
};

export const PriceBlock = ({ price, listPrice, unit = "per night", size = "sm" }: PriceBlockProps) => {
  const percent = getDiscountPercent(price, listPrice);
  const { symbol, number } = formatMoneyParts(price);
  const style = SIZES[size];

  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        {percent > 0 && (
          <span className={`font-light text-red-700 ${style.percent}`}>-{percent}%</span>
        )}

        <span className="sr-only">{formatMoney(price)}</span>
        <span aria-hidden="true" className="inline-flex items-start text-ink-900">
          <span className={`mr-0.5 mt-0.5 ${style.symbol}`}>{symbol}</span>
          <span className={`font-medium leading-none ${style.number}`}>{number}</span>
        </span>

        <span className="text-xs text-ink-500">{unit}</span>
      </p>

      {percent > 0 && listPrice != null && (
        <p className="text-xs text-ink-500">
          List: <del>{formatMoney(listPrice)}</del>
        </p>
      )}
    </div>
  );
};