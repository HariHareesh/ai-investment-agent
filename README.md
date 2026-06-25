# AI Investment Research Agent

## Overview

I built this project to understand how AI can be used with real financial data to help users research a company before making an investment decision.

The application allows the user to enter the name of a publicly listed company. It collects financial information, fetches the latest news, generates an AI-based analysis, and finally provides an investment recommendation as **INVEST** or **PASS** along with a confidence score.

The main goal of this project is to reduce the time required to manually research a company from different websites.

---

## Features

- Search any publicly listed company
- Fetch live financial information
- Collect recent news related to the company
- Generate AI-based company analysis
- Provide an INVEST or PASS recommendation
- Display confidence score
- Show reasons and risks behind the recommendation
- Handle invalid company names gracefully

---

## Tech Stack

### Frontend

- React.js
- Axios

### Backend

- Node.js
- Express.js

### AI & Workflow

- Google Gemini API
- LangGraph

### APIs Used

- Yahoo Finance API
- Tavily Search API

---

## How the Project Works

The application follows these steps:

1. The user enters a company name.
2. The backend searches Yahoo Finance for financial data.
3. Tavily searches for the latest news related to the company.
4. Gemini reads both the financial data and news and generates a simple analysis.
5. A rule-based scoring engine calculates a confidence score.
6. The application returns either **INVEST** or **PASS** along with reasons and risks.
7. The frontend displays all the information in a simple dashboard.

---

## LangGraph Workflow

```
START
   │
   ▼
Fetch Financial Data
   │
   ▼
Fetch Latest News
   │
   ▼
Generate AI Analysis
   │
   ▼
Generate Final Decision
   │
   ▼
END
```

---

## Project Structure

```
ai-investment-agent

backend
    config
    src
        agent
        routes
        services

frontend
    src
        api
        components

README.md
```

---

## Investment Decision Logic

Instead of completely depending on AI, I also added a simple rule-based scoring system.

The decision is calculated using factors like:

- P/E Ratio
- EPS
- Market Price
- 52 Week High
- Recent News Sentiment

These factors increase or decrease the confidence score.

Finally,

- Higher confidence → INVEST
- Lower confidence → PASS

I used this approach because it is simple, easy to explain, and gives consistent results.

---

## Error Handling

The application can handle different situations such as:

- Invalid company names
- Missing financial data
- Gemini API quota errors
- News API failures

Whenever possible, the application returns a meaningful message instead of crashing.

---

## Challenges I Faced

While building this project I faced a few issues.

- Gemini API quota exceeded
- Invalid API keys
- Wrong Gemini model names
- Invalid company names returning random companies
- Integrating multiple APIs together

I fixed these issues by improving error handling and validating company names before generating the final result.

---

## Future Improvements

If I continue working on this project, I would like to add:

- User Login
- Portfolio Tracking
- Stock Price Charts
- Better News Sentiment Analysis
- Historical Financial Analysis
- Compare Multiple Companies
- Save Previous Searches

---

## How to Run

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```
GEMINI_API_KEY=YOUR_API_KEY
TAVILY_API_KEY=YOUR_API_KEY
```

---

## Sample Output

Example:

Company:
TCS

Decision:
PASS

Confidence:
60%

Reasons

- Positive EPS
- Reasonable valuation
- Financial data available

Risks

- Recent stock price weakness
- Negative market sentiment

---

## What I Learned

Through this project I learned how different APIs can work together in a single application.

I also learned how LangGraph can organize AI workflows, how React communicates with a backend API, and how AI-generated insights can be combined with simple business rules to build a useful application.

Overall, this project helped me understand how AI can be integrated into real-world software applications.