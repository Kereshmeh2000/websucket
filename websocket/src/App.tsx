import TradeList from "./components/TradeList";
import { useBinanceTrades } from "./hooks/useBinanceTrades";
import "./App.css";

export default function App() {
  const trades = useBinanceTrades();
  const isLoading = trades.length === 0;

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">BTC/USDT Live Trades</h1>

        {isLoading ? (
          <div className="loader">Loading...</div>
        ) : (
          <TradeList trades={trades} />
        )}
      </div>
    </div>
  );
}
