import { useEffect, useState } from "react";

type Trade = {
  p: string; // price
  q: string; // quantity
  T: number; // trade time
};

export default function WebSocketDemo() {
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    const socket = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@trade"
    );

    socket.onopen = () => {
      console.log("✅ Connected to Binance WebSocket");
    };

    socket.onmessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      setTrades((prev) => [data, ...prev].slice(0, 20)); // آخرین ۲۰ معامله
    };

    socket.onerror = (err) => {
      console.error("❌ WebSocket Error:", err);
    };

    socket.onclose = () => {
      console.log("🔌 WebSocket closed");
    };

    return () => socket.close();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">BTC/USDT Live Trades</h1>
      <ul className="list-disc pl-5">
        {trades.map((trade, i) => (
          <li key={i}>
            Price: ${trade.p} | Qty: {trade.q} | Time:{" "}
            {new Date(trade.T).toLocaleTimeString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
