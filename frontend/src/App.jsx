import { useState } from "react";
import CompanyForm from "./components/CompanyForm";
import ResultCard from "./components/ResultCard";
import Loader from "./components/Loader";
import { researchCompany } from "./api/client";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleResearch = async (companyName) => {
    try {
      setLoading(true);

      const data = await researchCompany(companyName);

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to research company");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="app">
    <h1 className="title">
      AI Investment Research Agent
    </h1>

    <p className="subtitle">
      Enter a company name and get an AI-powered investment recommendation.
    </p>

    <CompanyForm onSubmit={handleResearch} />

    {loading && <Loader />}

    {!loading && result && (
      <ResultCard data={result} />
    )}
  </div>
);
}

export default App;