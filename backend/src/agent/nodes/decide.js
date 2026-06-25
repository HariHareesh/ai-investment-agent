function decide(state) {
  const financials = state.financials || {};
  const news = state.news || [];

  let score = 50;
  const reasons = [];
  const risks = [];

  if (financials.peRatio && financials.peRatio < 25) {
    score += 12;
    reasons.push("P/E ratio is within a reasonable range.");
  }

  if (financials.eps && financials.eps > 0) {
    score += 10;
    reasons.push("The company is profitable based on positive EPS.");
  }

  if (
    financials.marketPrice &&
    financials.fiftyTwoWeekHigh &&
    financials.marketPrice < financials.fiftyTwoWeekHigh * 0.75
  ) {
    score -= 12;
    risks.push("The stock is trading significantly below its 52-week high.");
  }

  const negativeNews = news.filter((item) =>
    item.content?.toLowerCase().includes("declined") ||
    item.content?.toLowerCase().includes("down") ||
    item.content?.toLowerCase().includes("underperforming") ||
    item.content?.toLowerCase().includes("risk")
  );

  if (negativeNews.length >= 2) {
    score -= 10;
    risks.push("Recent news shows negative or cautious market sentiment.");
  }

  if (news.length > 0) {
    reasons.push("Recent news data was included in the decision.");
  }

  score = Math.max(0, Math.min(100, score));

  const decision = score >= 60 ? "INVEST" : "PASS";

  return {
    ...state,
    decisionResult: {
      decision,
      confidence: score,
      reasons,
      risks,
      summary:
        decision === "INVEST"
          ? "The company shows acceptable fundamentals and the risk level appears manageable based on the collected data."
          : "The agent recommends passing for now because the current risk indicators and recent sentiment do not provide enough confidence.",
    },
  };
}

module.exports = decide;