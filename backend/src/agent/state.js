const { Annotation } = require("@langchain/langgraph");

const AgentState = Annotation.Root({
  companyName: Annotation(),
  symbol: Annotation(),
  financials: Annotation(),
  financialError: Annotation(),

  news: Annotation(),
  newsError: Annotation(),

  analysis: Annotation(),
  analysisError: Annotation(),

  decisionResult: Annotation(),
  decisionError: Annotation(),
});

module.exports = AgentState;