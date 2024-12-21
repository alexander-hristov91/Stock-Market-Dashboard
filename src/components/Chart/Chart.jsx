import { Box, Paper } from "@mui/material"
import { createChart } from "lightweight-charts"
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"

/** NOT FINISHED */
const Chart = ({ symbolData }) => {
    const chartContainerRef = useRef(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const convertToCandle = useCallback((symbolDataArray) => {
        return symbolDataArray.map(({ timeStamp, open, high, low, close, volume }) => {
            return { time: timeStamp, open: Number(open), high: Number(high), low: Number(low), close: Number(close) }
        })
    }, [])

    const candleData = useMemo(() => {
        return symbolData ? convertToCandle(symbolData.data) : null
    }, [convertToCandle, symbolData])

    useEffect(() => {
        if (!symbolData) return
        const chart = createChart(chartContainerRef.current, {
            width: chartContainerRef.current.offsetWidth,
            height: 400,
            backgroundColor: "red",
        })
        // Demos: https://www.tradingview.com/lightweight-charts/

        // Adjust the scroll position, so that the data fit's the window
        chart.timeScale().fitContent()

        const candlestickSeries = chart.addCandlestickSeries()

        candlestickSeries.setData(candleData)

        setLoading(false)

        return () => chart.remove() // Cleanup
    }, [symbolData, candleData])

    return (
        <Box sx={{ width: "100%" }}>
            <Paper sx={{ width: "100%", mb: 2 }}>{symbolData && <div ref={chartContainerRef} style={{ width: "100%", height: "400px" }} />}</Paper>
        </Box>
    )
}

Chart.propTypes = {
    symbolData: symbolDataFormatterResType,
}

export default memo(Chart)

// import React, { useEffect, useRef, useState } from 'react';
// import { createChart } from 'lightweight-charts';
// import axios from 'axios';

// const Chart = ({ symbol = 'AAPL', interval = '5min' }) => {
//   const chartContainerRef = useRef(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const sampleData = [
//     { time: 1697596800, open: 207.5, high: 208.5, low: 206.8, close: 207.8 },
//     { time: 1697600400, open: 207.8, high: 208.9, low: 207.2, close: 208.6 },
//     { time: 1697604000, open: 208.6, high: 209.4, low: 208.0, close: 209.0 },
//     { time: 1697607600, open: 209.0, high: 209.5, low: 208.2, close: 208.7 },
//   ];

// //   useEffect(() => {
// //     const fetchStockData = async () => {
// //       const apiKey = 'QUA57E5K3LDUXO1A';
// //       const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=5min&apikey=${apiKey}`;

// //       try {
// //         const response = await axios.get(url);
// //         const rawData = response.data['Time Series (5min)'];

// //         if (!rawData) {
// //           setError('No data found for the specified stock.');
// //           return;
// //         }

// //         // Transform data into the format required by Lightweight Charts
// //         const transformedData = Object.entries(rawData).map(([time, values]) => ({
// //           time: Math.floor(new Date(time).getTime() / 1000),
// //     open: parseFloat(values['1. open']),
// //     high: parseFloat(values['2. high']),
// //     low: parseFloat(values['3. low']),
// //     close: parseFloat(values['4. close']),
// //         })).reverse(); // Reverse to ensure chronological order

// //         // Create the chart
// //         const chart = createChart(chartContainerRef.current, {
// //           width: chartContainerRef.current.offsetWidth,
// //           height: 400,
// //         });

// //         const candlestickSeries = chart.addCandlestickSeries();
// //         candlestickSeries.setData(transformedData);

// //         setLoading(false);

// //         return () => chart.remove(); // Cleanup
// //       } catch (err) {
// //         console.error(err);
// //         setError('Failed to fetch stock data. Please try again later.');
// //         setLoading(false);
// //       }
// //     };

// //     fetchStockData();
// //   }, [symbol, interval]);

// //   return (
// //     <div>
// //       {loading && <p>Loading...</p>}
// //       {error && <p style={{ color: 'red' }}>{error}</p>}
// //       <div ref={chartContainerRef} style={{ width: '100%', height: '400px' }} />
// //     </div>
// //   );
// // };

// export default Chart;
