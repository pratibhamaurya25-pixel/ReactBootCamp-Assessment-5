import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

async function fetchTopCoins() {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cryptocurrencies");
  }

  return response.json();
}

function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["topCoins"],
    queryFn: fetchTopCoins,
    staleTime: 60000,
    refetchInterval:10000,
  });

  if (isLoading) {
    return <div className="page-state">Loading top cryptocurrencies...</div>;
  }

  if (error) {
    return <div className="page-state error">Error: {error.message}</div>;
  }

  return (
    <section className="page">
      <h2>Top Cryptocurrencies</h2>
      <p>Select a coin to see its live price and details.</p>
      <div className="coin-list">
        {data.map((coin) => (
          <Link key={coin.id} to={`/coin/${coin.id}`} className="coin-card">
            <div className="coin-card__top">
              <span className="coin-rank">#{coin.market_cap_rank || "—"}</span>
              <img src={coin.image} alt={coin.name} className="coin-image" />
            </div>
            <h3>{coin.name}</h3>
            <p>{coin.symbol.toUpperCase()}</p>
            <p className="coin-price">${coin.current_price.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;