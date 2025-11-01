import {
  CreditCard,
  Clock,
  CheckCircle,
  RefreshCwIcon,
  EyeIcon,
} from "lucide-react";
import { VariantProps, cva } from "class-variance-authority";
import content from "@/content.json";
import { formatNumber } from "@/lib/utils";

interface AccountCardProps {
  bankName: string;
  accountType: string;
  interestRate: string;
  balance: string;
  currency: string;
  balanceLabel: string;
  backgroundColor: keyof VariantProps<typeof cardVariants>["color"];
}

const cardVariants = cva("rounded-2xl p-6 shadow-lg bg-gradient-to-br", {
  variants: {
    color: {
      teal: "from-teal-800 to-teal-900",
      gray: "from-gray-800 to-gray-900",
      purple: "from-purple-800 to-purple-900",
    },
  },
  defaultVariants: {
    color: "teal",
  },
});

const badgeVariants = cva(
  "w-8 h-8 rounded-lg flex items-center justify-center",
  {
    variants: {
      color: {
        teal: "bg-teal-600",
        purple: "bg-purple-600",
        gray: "bg-gray-600",
      },
    },
    defaultVariants: {
      color: "teal",
    },
  }
);

export default function AccountCard({
  bankName,
  accountType,
  interestRate,
  balance,
  currency,
  balanceLabel,
  backgroundColor,
}: AccountCardProps) {
  return (
    <div
      className={cardVariants({
        color: backgroundColor,
      })}
    >
      <div className="flex items-start justify-between mb-8">
        <div className="bg-blue-700 p-1 rounded">
          <div className="flex items-center gap-1">
            <div className="w-4 h-3 bg-orange-400 rounded-sm" />
            <span className="text-white text-xs">{bankName}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="text-white text-sm font-bold">
              {content.app.title}
            </span>
            <CreditCard className="w-4 h-4 text-blue-500" />
          </div>
        </div>
      </div>

      <div className="space-y-1 mb-6">
        <h3 className="text-white text-center text-xs">{accountType}</h3>
        <p className="text-white text-center text-md font-demibold opacity-90">
          {interestRate}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 rounded-lg">
          <EyeIcon className="size-4 text-white" />
          <span className="text-white text-xs">{balanceLabel}</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="text-white text-xs">
            {formatNumber(balance)} {currency}
          </span>
          <RefreshCwIcon className="size-4 text-white" />
        </div>
      </div>
    </div>
  );
}
