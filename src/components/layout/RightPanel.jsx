import ExchangeCard from "../dashboard/ExchangeCard";
import PromoBanner from "../dashboard/PromoBanner";
import MiniAnalytics from "../dashboard/MiniAnalytics";

export default function RightPanel() {
  return (
    <aside className="w-[360px] flex flex-col gap-6 p-6 border-l border-border-dark bg-surface-dark overflow-y-auto custom-scrollbar">
      <PromoBanner />
      <ExchangeCard />
      <MiniAnalytics />

      <div className="mt-auto text-center py-4 border-t border-border-dark">
        <p className="text-[10px] text-slate-500">
          © 2024 TradePro Fintech. All rights reserved.
        </p>
      </div>
    </aside>
  );
}
