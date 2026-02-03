export default function ExchangeCard() {
  return (
    <div className="bg-white/5 border border-border-dark rounded-xl p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-white">Exchange</h3>

        <div className="flex p-1 bg-background-dark rounded-lg">
          <button className="px-3 py-1 text-[10px] font-bold bg-primary text-background-dark rounded-md">
            Buy
          </button>
          <button className="px-3 py-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors">
            Sell
          </button>
          <button className="px-3 py-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors">
            Swap
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="p-4 bg-background-dark rounded-xl border border-border-dark">
          <div className="flex justify-between mb-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase">
              You Pay
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              Balance: 1.24 BTC
            </span>
          </div>

          <div className="flex items-center justify-between">
            <input
              className="bg-transparent border-none p-0 text-xl font-bold text-white focus:ring-0 w-1/2"
              type="text"
              defaultValue="0.5"
            />

            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-border-dark cursor-pointer hover:bg-white/10 transition-colors">
              <div className="size-5 bg-[#f7931a] rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                BTC
              </div>
              <span className="text-xs font-bold text-white">BTC</span>
              <span className="material-symbols-outlined text-sm text-slate-500">
                expand_more
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center -my-3 z-10">
          <div className="size-8 bg-surface-dark border border-border-dark rounded-full flex items-center justify-center text-primary cursor-pointer hover:rotate-180 transition-transform duration-500">
            <span className="material-symbols-outlined text-sm">swap_vert</span>
          </div>
        </div>

        <div className="p-4 bg-background-dark rounded-xl border border-border-dark">
          <div className="flex justify-between mb-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase">
              You Receive
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              Est. Price: $34,120
            </span>
          </div>

          <div className="flex items-center justify-between">
            <input
              className="bg-transparent border-none p-0 text-xl font-bold text-white focus:ring-0 w-1/2"
              type="text"
              defaultValue="9.24"
            />

            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-border-dark cursor-pointer hover:bg-white/10 transition-colors">
              <div className="size-5 bg-[#627eea] rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                ETH
              </div>
              <span className="text-xs font-bold text-white">ETH</span>
              <span className="material-symbols-outlined text-sm text-slate-500">
                expand_more
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 px-2">
          <div className="flex justify-between text-[10px] text-slate-500 mb-2 font-bold">
            <span>ALLOCATION</span>
            <span className="text-primary">40%</span>
          </div>

          <div className="relative h-1.5 bg-background-dark rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-[40%] bg-primary shadow-[0_0_10px_rgba(0,230,168,0.5)]" />
          </div>

          <div className="flex justify-between mt-2">
            <button className="text-[10px] font-bold text-slate-500 hover:text-white">
              25%
            </button>
            <button className="text-[10px] font-bold text-slate-500 hover:text-white">
              50%
            </button>
            <button className="text-[10px] font-bold text-slate-500 hover:text-white">
              75%
            </button>
            <button className="text-[10px] font-bold text-slate-500 hover:text-white">
              MAX
            </button>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-primary to-[#00c38d] text-background-dark font-black py-4 rounded-xl mt-4 shadow-lg hover:shadow-primary/20 transition-all uppercase tracking-widest text-sm">
          Buy ETH
        </button>
      </div>
    </div>
  );
}
