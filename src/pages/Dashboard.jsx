import React, { useEffect, useState } from "react";
import { getStates, getStateDateRange, getDashboard } from "../api";

export default function Dashboard() {
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [dashboard, setDashboard] = useState(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");
  const [dateOptions, setDateOptions] = useState([]);

  // Load states
  useEffect(() => {
    getStates().then((s) => {
      setStates(s);
      if (s.length) setSelectedState(s[0]);
    });
  }, []);

  // Load min/max date range when state changes
  useEffect(() => {
    if (!selectedState) return;
    const range = getStateDateRange(selectedState);
    if (range) {
      setMinDate(range.min);
      setMaxDate(range.max);
     // setDateOptions(range.dates);
      const dates = generateDateList(range.min, range.max);
      setDateOptions(dates);
      setFrom(range.min);
      setTo(range.max);
    }
  }, [selectedState]);

  // Initial dashboard load
  useEffect(() => {
    if (!selectedState) return;
    getDashboard(selectedState, from, to).then((dd) => setDashboard(dd));
  }, [selectedState, from, to]);

  // Generate date array
  function generateDateList(min, max) {
    const start = new Date(min);
    const end = new Date(max);
    const dates = [];
    while (start <= end) {
      dates.push(start.toISOString().split("T")[0]);
      start.setDate(start.getDate() + 1);
    }
    return dates;
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
        {/* State Dropdown */}
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
        >
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* From Date Dropdown */}
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {dateOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        {/* To Date Dropdown */}
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {dateOptions
            .filter((d) => d >= from)
            .map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 20,
        }}
      >
        <div className="card">
          Total Sales: {dashboard?.cards?.totalSales ?? "-"}
        </div>
        <div className="card">
          Quantity: {dashboard?.cards?.quantitySold ?? "-"}
        </div>
        <div className="card">
          Discount: {dashboard?.cards?.discount ?? "-"}
        </div>
        <div className="card">
          Profit: {dashboard?.cards?.profit ?? "-"}
        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>Sales by City</h3>
        <pre>{JSON.stringify(dashboard?.salesByCity, null, 2)}</pre>
      </div>
    </div>
  );
}