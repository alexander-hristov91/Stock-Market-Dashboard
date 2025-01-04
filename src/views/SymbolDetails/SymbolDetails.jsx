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

    console.log("symbolsDetails", symbolsDetails)

    return <div>SymbolDetails for {symbol}</div>
}

export default SymbolDetails
