import {
  ShoppingBag,
  CreditCard,
  LucideIcon,
  ArrowRightLeft,
  ReceiptText,
} from "lucide-react";

interface ActionButtonProps {
  id: string;
  label: string;
  onClick?: () => void;
}

const Icons: { [key: string]: LucideIcon } = {
  convert: ArrowRightLeft,
  sell: ShoppingBag,
  purchase: CreditCard,
  transactions: ReceiptText,
};

export default function ActionButton({
  id,
  label,
  onClick,
}: ActionButtonProps) {
  const Icon = Icons[id];
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2">
      <div className="size-14 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-300">
        <Icon className="size-6 text-orange-500" />
      </div>
      <span className="text-xs text-gray-700 font-demibold">{label}</span>
    </button>
  );
}
