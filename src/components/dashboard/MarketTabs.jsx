export default function MarketTabs() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-2 p-1 bg-surface-dark rounded-xl border border-border-dark">
        <button className="px-4 py-1.5 text-xs font-bold text-background-dark bg-primary rounded-lg">
          Top
        </button>
        <button className="px-4 py-1.5 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition-colors">
          Trending
        </button>
        <button className="px-4 py-1.5 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition-colors">
          Gainers
        </button>
        <button className="px-4 py-1.5 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition-colors">
          Losers
        </button>
      </div>

      <div className="flex items-center gap-2 text-slate-500 text-xs">
        <span>Update in 4s</span>
        <span className="material-symbols-outlined text-sm">sync</span>
      </div>
    </div>
  );
}
