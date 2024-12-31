export const formatter = ({ data, metaData }) => {
    return data.map(({ timeStamp, open, high, low, close, volume }) => {
        return { time: timeStamp, open: Number(open), high: Number(high), low: Number(low), close: Number(close), value: Number(volume), symbol: metaData.symbol }
    })
}

export const areaSeries = {
    topColor: "#2962FF",
    bottomColor: "rgba(41, 98, 255, 0.28)",
    lineColor: "#2962FF",
    lineWidth: 2,
}

// series.priceScale().applyOptions({
//     scaleMargins: {
//         top: 0.3, // leave some space for the legend
//         bottom: 0.25,
//     },
// });
