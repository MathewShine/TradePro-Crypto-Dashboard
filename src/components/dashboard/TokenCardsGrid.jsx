import TokenCard from "./TokenCard";
import { trendingTokens } from "../../data/mockTrending";

export default function TokenCardsGrid() {
  return (
    <div className="grid grid-cols-5 gap-4 mb-8">
      {trendingTokens.map((t) => (
        <TokenCard key={t.id} token={t} />
      ))}
    </div>
  );
}
