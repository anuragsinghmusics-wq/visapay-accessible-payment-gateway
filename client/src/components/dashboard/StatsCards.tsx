import React from "react";
import { DollarSign, CheckCircle2, TrendingUp, CreditCard } from "lucide-react";

export interface StatsCardsProps {
  totalVolume: number;
  totalTransactions: number;
  approvalRate: number;
  averageTicketSize: number;
  currency?: string;
}

export const StatsCards: React.FC<StatsCardsProps> = ({
  totalVolume,
  totalTransactions,
  approvalRate,
  averageTicketSize,
  currency = "USD",
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(val);
  };

  const cards = [
    {
      id: "stat-volume",
      label: "Total Gross Volume",
      value: formatCurrency(totalVolume),
      detail: "Settled payment volume",
      icon: DollarSign,
      color: "text-premium-accentGold bg-premium-card-soft border-premium-border",
    },
    {
      id: "stat-txns",
      label: "Total Transactions",
      value: totalTransactions.toLocaleString(),
      detail: "All payment attempts",
      icon: CreditCard,
      color: "text-premium-info bg-premium-card-soft border-premium-border",
    },
    {
      id: "stat-approval",
      label: "Network Approval Rate",
      value: `${approvalRate.toFixed(1)}%`,
      detail: "Zero fraud authorization rate",
      icon: CheckCircle2,
      color: "text-premium-success bg-premium-card-soft border-premium-border",
    },
    {
      id: "stat-ticket",
      label: "Average Ticket Size",
      value: formatCurrency(averageTicketSize),
      detail: "Per approved checkout",
      icon: TrendingUp,
      color: "text-premium-warning bg-premium-card-soft border-premium-border",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="glass-card-interactive rounded-2xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                {card.label}
              </span>
              <div className={`p-2 rounded-xl border ${card.color}`}>
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-premium-fg tracking-tight">
                {card.value}
              </div>
              <p className="text-xs text-premium-muted mt-1">{card.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

