import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const currencies = ["USD", "EUR", "GBP", "PKR", "INR", "CAD", "AUD", "JPY"];

  async function convertCurrency() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(
        `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`
      );
      const data = await res.json();
      setResult(data.result);
    } catch (e) {
      setResult("Error fetching rates.");
    }
    setLoading(false);
  }

  return (
    <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 400, margin: "auto" }}>
      <h1>FX Snap – Currency Converter</h1>
      <div>
        <input
          type="number"
          value={amount}
          min={0}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: 100, marginRight: 8 }}
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {currencies.map((cur) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
        <span style={{ margin: "0 8px" }}>to</span>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {currencies.map((cur) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
      </div>
      <button onClick={convertCurrency} style={{ marginTop: 16 }}>
        Convert
      </button>
      <div style={{ marginTop: 16, minHeight: 24 }}>
        {loading && "Converting..."}
        {result && !loading && (
          <div>
            {amount} {from} = <strong>{result}</strong> {to}
          </div>
        )}
      </div>
    </main>
  );
}