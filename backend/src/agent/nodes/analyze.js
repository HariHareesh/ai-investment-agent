const { GoogleGenerativeAI } = require("@google/generative-ai");
const { geminiApiKey } = require("../../config/env");

const genAI = new GoogleGenerativeAI(geminiApiKey);

async function analyze(state) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
    });

    const prompt = `
You are helping with an educational investment research project.

Analyze this company using the financial data and news below.

Company: ${state.financials?.companyName || state.companyName}

Financial data:
${JSON.stringify(state.financials, null, 2)}

Recent news:
${JSON.stringify(state.news, null, 2)}

Give a simple analysis with:
1. Business summary
2. Financial strength
3. Recent market/news sentiment
4. Main positives
5. Main risks

Keep it clear and short.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return {
      ...state,
      analysis: response.text(),
    };
  } catch (error) {
    const fallbackAnalysis = `
Business summary: ${state.financials?.companyName || state.companyName} is a listed company.

Financial strength: The company has market price ${state.financials?.marketPrice || "N/A"} ${state.financials?.currency || ""}, market cap ${state.financials?.marketCap || "N/A"}, P/E ratio ${state.financials?.peRatio || "N/A"}, and EPS ${state.financials?.eps || "N/A"}.

Recent sentiment: Recent news and stock data should be reviewed carefully before making a decision.

Main positives: Established listed company, available market data, and measurable valuation indicators.

Main risks: Stock price weakness, market volatility, and incomplete qualitative information.
`;

    return {
  ...state,
  analysis: fallbackAnalysis,
};
  }
}

module.exports = analyze;