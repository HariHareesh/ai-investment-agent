import { useState } from "react";

function CompanyForm({ onSubmit }) {
  const [companyName, setCompanyName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!companyName.trim()) return;

    onSubmit(companyName);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter company name"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />

      <button type="submit">
        Research Company
      </button>
    </form>
  );
}

export default CompanyForm;