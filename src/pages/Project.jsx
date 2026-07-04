import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

async function fetchCoinDetails(coinId) {
  const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch coin details");
  }

  return response.json();
}

function CoinDetails() {
  const { coinId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["coinDetails", coinId],
    queryFn: () => fetchCoinDetails(coinId),
    staleTime: 60000,
    retry: false,
  });

  if (isLoading) {
    return <div className="page-state">Loading coin details...</div>;
  }

  if (error || !data) {
    return <div className="page-state error">Unable to load this coin right now.</div>;
  }

  const currentPrice = data.market_data?.current_price?.usd;
  const marketCap = data.market_data?.market_cap?.usd;

  return (
    <section>
      <button className="back-button" onClick={() => navigate("/")}>
        Back to Dashboard
      </button>

      <div>
        <img src={data.image?.large} alt={data.name} className="coin-image coin-image--large" />
        <div>
          <h2>{data.name}</h2>
          <p>{data.symbol?.toUpperCase()}</p>
        </div>
      </div>

      <div>
        <div>
          <h3>Live Price</h3>
          <p>${currentPrice?.toLocaleString() ?? "—"}</p>
        </div>
        <div>
          <h3>Market Cap</h3>
          <p>${marketCap?.toLocaleString() ?? "—"}</p>
        </div>
      </div>

      <p>
        {data.description?.en?.replace(/<[^>]*>/g, "").slice(0, 220) || "No description available."}
      </p>
    </section>
  );
}

export default CoinDetails;
