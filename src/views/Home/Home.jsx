import React, { useState, useEffect } from "react";
import Chart from "../../components/Chart/Chart"; // Adjust if needed
import DataGrid from "../../views/DataGrid/DataGrid"; // Adjust if needed

const Home = () => {
  const [rows, setRows] = useState([]);
  const [columns] = useState([
    { key: "checkbox", name: "Show Chart", editable: false, width: 50 },
    { key: "symbol", name: "Symbol", editable: true, width: 150 },
    { key: "name", name: "Name", editable: true, width: 200 },
    { key: "price", name: "Price", editable: true, width: 120 },
    { key: "change", name: "Change", editable: true, width: 120 },
    { key: "percentChange", name: "%Change", editable: true, width: 120 },
    { key: "volume", name: "Volume", editable: true, width: 120 },
    { key: "avgVolume", name: "AVG. Volume", editable: true, width: 120 },
    { key: "marketCap", name: "Market Cap", editable: true, width: 120 },
    { key: "peRatio", name: "P/E Ratio", editable: true, width: 120 },
    { key: "oneDayChart", name: "1 Day Chart", editable: true, width: 150 },
  ]);

  // Simulate API data fetch
  useEffect(() => {
    const fetchData = () => {
      const mockData = [
        {
          id: 1,
          checkbox: false,
          symbol: "AAPL",
          name: "Apple Inc.",
          price: "$145.30",
          change: "+1.50",
          percentChange: "+1.04%",
          volume: "50,000,000",
          avgVolume: "55,000,000",
          marketCap: "$2.5T",
          peRatio: "30.4",
          oneDayChart: "Chart here",
        },
        {
          id: 2,
          checkbox: false,
          symbol: "GOOGL",
          name: "Alphabet Inc.",
          price: "$2750.60",
          change: "-20.50",
          percentChange: "-0.74%",
          volume: "1,200,000",
          avgVolume: "1,300,000",
          marketCap: "$1.8T",
          peRatio: "25.5",
          oneDayChart: "Chart here",
        },
      ];

      setRows(mockData);
    };

    fetchData();
  }, []);

  const handleRowsChange = (newRows) => {
    setRows(newRows);
  };

  return (
    <div className="home-container">
      <h1>Welcome to the Stock Market Dashboard</h1>
      <Chart chartData={[]} /> {/* Replace with real chart data */}
      <DataGrid rows={rows} columns={columns} onRowsChange={handleRowsChange} />
    </div>
  );
};

export default Home;
