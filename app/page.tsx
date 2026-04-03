"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    assetType: "", location: "", assetLifespan: "", supplyChainExposure: "",
    regulatoryExposure: "", insuranceCoverage: "", scenario: "",
  });
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setReport("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Failed");
      else setReport(data.report);
    } catch { setError("An error occurred"); }
    finally { setLoading(false); }
  };

  const isValid = Object.values(form).every((v) => v);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-rose-400 mb-2">AI Climate Risk Assessment</h1>
          <p className="text-slate-400">Generate comprehensive climate risk assessments for businesses and real estate</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Asset / Business Type", name: "assetType", placeholder: "Commercial property, manufacturing facility, data center..." },
              { label: "Geographic Location", name: "location", placeholder: "City, State, Country" },
              { label: "Asset Lifespan (years)", name: "assetLifespan", type: "number", placeholder: "25" },
            ].map((f: any) => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{f.label}</label>
                <input name={f.name} type={f.type || "text"} placeholder={f.placeholder} value={form[f.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500" />
              </div>
            ))}
            {[
              { label: "Supply Chain Exposure", name: "supplyChainExposure", options: ["Minimal - local only", "Regional - domestic suppliers", "Global - international supply chain"] },
              { label: "Regulatory Exposure", name: "regulatoryExposure", options: ["Low - limited requirements", "Medium - some disclosure rules", "High - SEC/EU taxonomy mandatory"] },
              { label: "Insurance Coverage", name: "insuranceCoverage", options: ["Basic coverage", "Standard with climate exclusions", "Comprehensive with climate riders"] },
              { label: "Scenario Analysis", name: "scenario", options: ["RCP 4.5 (Moderate)", "RCP 8.5 (High)", "Both scenarios"] },
            ].map((s) => (
              <div key={s.name}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{s.label}</label>
                <select name={s.name} value={form[s.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500">
                  <option value="">Select</option>
                  {s.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>

          <button type="submit" disabled={!isValid || loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${isValid && !loading ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-slate-700 text-slate-500 cursor-not-allowed"}`}>
            {loading ? "Generating Risk Assessment..." : "Generate Risk Assessment"}
          </button>
        </form>

        {error && <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-300">{error}</div>}

        {report && (
          <div className="mt-8 bg-slate-900 rounded-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Climate Risk Assessment Report</h2>
            <div className="text-slate-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </div>
  );
}