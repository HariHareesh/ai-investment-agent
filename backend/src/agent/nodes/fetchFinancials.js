const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance();

function cleanText(value) {
  return value
    ?.toLowerCase()
    .replace(/limited|ltd|inc|corporation|corp|company|co|plc/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
}

function isValidMatch(stock, companyName) {
  const input = cleanText(companyName);
  const longName = cleanText(stock.longname || "");
  const shortName = cleanText(stock.shortname || "");
  const symbol = stock.symbol?.toLowerCase() || "";

  if (!input) return false;

  return (
    longName.includes(input) ||
    shortName.includes(input) ||
    input.includes(longName) ||
    input.includes(shortName) ||
    symbol.split(".")[0] === input
  );
}

function pickBestStock(quotes, companyName) {
  const input = companyName.trim().toUpperCase();

  const stockQuotes = quotes.filter(
    (item) => item.quoteType === "EQUITY" && item.symbol
  );

  if (input === "TCS") {
    const tcsIndia = stockQuotes.find(
      (item) => item.symbol === "TCS.NS"
    );

    if (tcsIndia) return tcsIndia;
  }

  const validMatches = stockQuotes.filter((item) =>
    isValidMatch(item, companyName)
  );

  if (validMatches.length === 0) {
    return null;
  }

  const indianMatch = validMatches.find((item) =>
    item.symbol.endsWith(".NS")
  );

  if (indianMatch) return indianMatch;

  const exactSymbolMatch = validMatches.find(
    (item) =>
      item.symbol.split(".")[0].toUpperCase() === input
  );

  if (exactSymbolMatch) return exactSymbolMatch;

  return validMatches[0];
}

async function fetchFinancials(state) {
  const companyName = state.companyName;

  try {
    const searchResult = await yahooFinance.search(companyName);

    const selectedStock = pickBestStock(
      searchResult.quotes || [],
      companyName
    );

    if (!selectedStock) {
      return {
        ...state,
        symbol: null,
        financials: null,
        financialError:
          "No matching listed company found. Please enter a valid publicly listed company name.",
      };
    }

    const quote = await yahooFinance.quote(selectedStock.symbol);

    return {
      ...state,
      symbol: selectedStock.symbol,
      financials: {
        companyName:
          quote.longName ||
          selectedStock.longname ||
          companyName,
        symbol: quote.symbol,
        exchange:
          quote.fullExchangeName ||
          selectedStock.exchDisp,
        currency: quote.currency,
        marketPrice: quote.regularMarketPrice,
        marketCap: quote.marketCap,
        peRatio: quote.trailingPE,
        eps: quote.epsTrailingTwelveMonths,
        fiftyTwoWeekHigh: quote.fiftyTwoWeekHigh,
        fiftyTwoWeekLow: quote.fiftyTwoWeekLow,
      },
    };
  } catch (error) {
    return {
      ...state,
      symbol: null,
      financials: null,
      financialError: error.message,
    };
  }
}

module.exports = fetchFinancials;