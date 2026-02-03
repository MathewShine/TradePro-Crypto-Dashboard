import { marketRows } from "../../data/mockMarket";

export default function MarketTable() {
  return (
    <div className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-500 text-[10px] uppercase tracking-widest border-b border-border-dark">
            <th className="py-4 px-6 font-medium"># Rank</th>
            <th className="py-4 px-6 font-medium">Name</th>
            <th className="py-4 px-6 font-medium">Price</th>
            <th className="py-4 px-6 font-medium">1h %</th>
            <th className="py-4 px-6 font-medium">24h %</th>
            <th className="py-4 px-6 font-medium">Market Cap</th>
            <th className="py-4 px-6 font-medium">Volume (24h)</th>
            <th className="py-4 px-6 font-medium text-right">Last 7 Days</th>
          </tr>
        </thead>

        <tbody className="text-sm">
          {marketRows.map((r) => (
            <tr
              key={r.rank}
              className="border-b border-border-dark hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <td className="py-4 px-6 text-slate-400">{r.rank}</td>

              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className={`size-8 ${r.badgeBg} rounded-full flex items-center justify-center text-[10px] font-bold ${r.badgeText}`}>
                    {r.symbol}
                  </div>
                  <div>
                    <p className="font-bold text-white">{r.name}</p>
                    <p className="text-[10px] text-slate-500">{r.symbol}</p>
                  </div>
                </div>
              </td>

              <td className="py-4 px-6 font-medium text-white">{r.price}</td>
              <td className={`py-4 px-6 ${r.h1Class}`}>{r.h1}</td>
              <td className={`py-4 px-6 ${r.h24Class}`}>{r.h24}</td>
              <td className="py-4 px-6 text-slate-400">{r.marketCap}</td>
              <td className="py-4 px-6 text-slate-400">{r.volume}</td>

              <td className="py-4 px-6 text-right">
                <div className={`h-6 w-24 ${r.sparkBg} ml-auto rounded-md overflow-hidden relative`}>
                  <div className={`absolute ${r.sparkPos} left-0 w-full ${r.sparkH} ${r.sparkFill} ${r.sparkBorder}`}></div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
