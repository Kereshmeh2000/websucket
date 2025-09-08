import { useEffect, useState } from "react";
import type { Trade } from "../types/Trade";

export function useBinanceTrades(limit = 20) {
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    const url = import.meta.env.VITE_BINANCE_WS_URL;
    const socket = new WebSocket(url);

    socket.onopen = () => {
      console.log("WebSocket connected");
    };

    socket.onmessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      setTrades((prev) => [data, ...prev].slice(0, limit));
    };

    socket.onclose = () => {
      console.log("WebSocket closed");
    };

    return () => socket.close();
  }, [limit]);

  return trades;
}
