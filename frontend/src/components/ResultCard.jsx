function ResultCard({ data }) {
  const decision = data.decisionResult?.decision;
  if (!data.financials) {
  return (
    <div className="result-card">
      <h2>Company not found</h2>
      <p className="error-text">
        {data.financialError}
      </p>
    </div>
  );
}

  const formatMarketCap = (value) => {
    if (!value) return "N/A";
    return `₹ ${(value / 1000000000000).toFixed(2)} Trillion`;
  };

  return (
    <div className="result-card">
      <h2>{data.financials?.companyName}</h2>
      <p className="symbol">Symbol: {data.symbol}</p>

      <h3 className={decision === "INVEST" ? "invest" : "pass"}>
        Decision: {decision}
      </h3>

      <p className="confidence">
        Confidence: {data.decisionResult?.confidence}%
      </p>

      <div className="metrics">
        <div>
          <span>Market Price</span>
          <strong>{data.financials?.currency} {data.financials?.marketPrice}</strong>
        </div>

        <div>
          <span>Market Cap</span>
          <strong>{formatMarketCap(data.financials?.marketCap)}</strong>
        </div>

        <div>
          <span>P/E Ratio</span>
          <strong>{data.financials?.peRatio}</strong>
        </div>

        <div>
          <span>EPS</span>
          <strong>{data.financials?.eps}</strong>
        </div>
      </div>

      <h3 className="section">Summary</h3>
      <p>{data.decisionResult?.summary}</p>

      <h3 className="section">AI Analysis</h3>
      <p className="analysis-text">{data.analysis}</p>

      <h3 className="section">Reasons</h3>
      <ul>
        {data.decisionResult?.reasons?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3 className="section">Risks</h3>
      <ul>
        {data.decisionResult?.risks?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3 className="section">Recent News</h3>
      <ul className="news-list">
        {data.news?.slice(0, 5).map((item, index) => (
          <li className="news-item" key={index}>
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResultCard;