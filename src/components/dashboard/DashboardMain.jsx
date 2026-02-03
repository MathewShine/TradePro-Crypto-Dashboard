import TrendingHeader from "./TrendingHeader";
import TokenCardsGrid from "./TokenCardsGrid";
import MarketTabs from "./MarketTabs";
import MarketTable from "./MarketTable";

export default function DashboardMain() {
  return (
    <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
      <TrendingHeader />
      <TokenCardsGrid />
      <div className="flex flex-col gap-4">
        <MarketTabs />
        <MarketTable />
      </div>
    </main>
  );
}
