import IconButton from "../ui/IconButton";
import Button from "../ui/Button";
import { topbarTickers } from "../../data/mockMarket";

export default function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-border-dark glass z-40">
      <div className="flex items-center gap-6 flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
            search
          </span>
          <input
            className="w-full bg-white/5 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary/50 text-white placeholder:text-slate-500"
            placeholder="Search by project..."
            type="text"
          />
        </div>

        <div className="hidden lg:flex items-center gap-6 overflow-hidden whitespace-nowrap">
          {topbarTickers.map((t, idx) => (
            <div
              key={t.symbol}
              className={idx === 0 ? "flex items-center gap-2" : "flex items-center gap-2 border-l border-border-dark pl-6"}
            >
              <span className="text-xs font-medium text-slate-400 uppercase">
                {t.symbol}
              </span>
              <span className="text-sm font-semibold text-white">{t.price}</span>
              <span className={`text-xs ${t.changeClass}`}>{t.change}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <IconButton icon="notifications" dot />

        <Button>
          Connect Wallet
        </Button>
      </div>
    </header>
  );
}
