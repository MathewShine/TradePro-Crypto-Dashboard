import navItems from "../../data/navItems";

export default function Sidebar() {
  return (
    <aside className="w-[72px] flex flex-col items-center py-8 border-r border-border-dark bg-surface-dark/50 backdrop-blur-xl z-50">
      <div className="mb-10">
        <div className="size-10 bg-primary rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined text-background-dark font-bold">
            bolt
          </span>
        </div>
      </div>

      <nav className="flex flex-col gap-6 flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={item.active
              ? "p-2 rounded-xl bg-primary/10 text-primary transition-colors"
              : "p-2 rounded-xl text-slate-500 hover:text-white transition-colors"}
          >
            <span
              className={
                item.active
                  ? "material-symbols-outlined fill-1"
                  : "material-symbols-outlined"
              }
            >
              {item.icon}
            </span>
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-6">
        <button className="p-2 rounded-xl text-slate-500 hover:text-white transition-colors">
          <span className="material-symbols-outlined">settings</span>
        </button>

        <div
          className="size-10 rounded-full bg-center bg-cover border-2 border-border-dark"
          data-alt="User avatar"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRmSdr6XOlZNM6QHOZM5eoqGZmj6oVKleC7YkeqK6Ya1eIFq3RWbuX_L099t5VwMqxdPBP9H5s1abnRRPGl3waEMpF57MFpkxCC4sZwP53gw9rpTBhW0a6Kjl8c4MnERV6R7dGCGKBM6AVU7WZSJIWC6p_BXFt_jY67g0jEY9kPih1coX6w_rET9c3NCKJ6_H17cq4_4EKxDf6WQgTolQLHpzydJ36wfaIIrJI9Q0mzeO3pP5mpOrvcM98WbYsCIOh8CiJW0o51DhK')",
          }}
        />
      </div>
    </aside>
  );
}
