const fetchFinancials = require("./nodes/fetchFinancials");
const fetchNews = require("./nodes/fetchNews");
const analyze = require("./nodes/analyze");
const decide = require("./nodes/decide");

async function runResearchAgent(companyName) {
  let state = {
    companyName,
    news: [],
  };

  state = await fetchFinancials(state);

  if (!state.financials) {
    return {
      ...state,
      news: [],
      analysis: null,
      decisionResult: null,
    };
  }

  state = await fetchNews(state);
  state = await analyze(state);
  state = await decide(state);

  return state;
}

module.exports = runResearchAgent;