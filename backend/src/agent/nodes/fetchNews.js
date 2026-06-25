const { tavily } = require("tavily");
const { tavilyApiKey } = require("../../config/env");

const client = tavily({ apiKey: tavilyApiKey });

async function fetchNews(state) {
  try {
    const query = `${state.financials?.companyName || state.companyName} latest business news stock performance`;

    const result = await client.search(query, {
      maxResults: 5,
      searchDepth: "basic",
    });

    const newsItems = (result.results || []).map((item) => ({
      title: item.title,
      url: item.url,
      content: item.content,
      score: item.score,
    }));

    return {
      ...state,
      news: newsItems,
    };
  } catch (error) {
    return {
      ...state,
      news: [],
      newsError: error.message,
    };
  }
}

module.exports = fetchNews;