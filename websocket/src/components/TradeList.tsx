import type { Trade } from "../types/Trade";

type Props = {
  trades: Trade[];
};

export default function TradeList({ trades }: Props) {
  return (
    <ul className="list-disc pl-5">
      {trades.map((trade, i) => (
        <li key={i}>
          Price: ${trade.p} | Quantity: {trade.q} | Time:{" "}
          {new Date(trade.T).toLocaleTimeString()}
        </li>
      ))}
    </ul>
  );
}
