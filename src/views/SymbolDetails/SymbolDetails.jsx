// import { useMemo } from "react"
// import { useParams } from "react-router-dom"
// import { useAppSelector } from "../../app/hooks"
// import { selectSymbolData } from "../../shared/dataSlice"
// import useGetSymbolsData from "../../shared/useGetSymbolsData"

// const SymbolDetails = () => {
//     let { symbol } = useParams()

//     const symbolArr = useMemo(() => [symbol], [symbol])

//     const symbolsDetailsss = useAppSelector(selectSymbolData, "asd")

//     const { data: symbolsDetails, loading: loadingSymbolsDetails, error: errorSymbolsDetails } = useGetSymbolsData(symbolArr)

//     console.log("symbolsDetails", symbolsDetails)

//     return <div>SymbolDetails for {symbol}</div>
// }

// export default SymbolDetails

import { useMemo } from "react"
import { useParams } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"
import { selectSymbolData } from "../../shared/dataSlice"
import useGetSymbolsData from "../../shared/useGetSymbolsData"

const SymbolDetails = () => {
    let { symbol } = useParams()

    const symbolArr = useMemo(() => [symbol], [symbol])

    const symbolsDetailsss = useAppSelector(selectSymbolData, "asd")

    const { data: symbolsDetails, loading: loadingSymbolsDetails, error: errorSymbolsDetails } = useGetSymbolsData(symbolArr)

    if (loadingSymbolsDetails) {
        return <div>Loading stock details for {symbol}...</div>
    }

    // if (errorSymbolsDetails) {
    //     return <div>Failed to load stock details for {symbol}.</div>
    // }

    if (!symbolsDetails || !symbolsDetails.metaData) {
        return <div>No data available for {symbol}.</div>
    }

    // const { metaData } = symbolsDetails
    const { information, lastRefreshed, maxDate, minDate, timeZone } = symbolsDetails.data[0].metaData
    console.log("MetaData:", symbolsDetails.data[0].metaData)

    return (
        <div>
            <h2>Stock Details for {symbol}</h2>
            <p>
                <strong>Information:</strong> {information}
            </p>
            <p>
                <strong>Last Refreshed:</strong> {lastRefreshed}
            </p>
            <p>
                <strong>Max Date:</strong> {maxDate}
            </p>
            <p>
                <strong>Min Date:</strong> {minDate}
            </p>
            <p>
                <strong>Time Zone:</strong> {timeZone}
            </p>
        </div>
    )
}

export default SymbolDetails
