import { useParams } from "react-router-dom"
import useGetSymbolsData from "../../shared/useGetSymbolsData"

const SymbolDetails = () => {
    let { symbol } = useParams()

    const { data: symbolsDetails, loading: loadingSymbolsDetails, error: errorSymbolsDetails } = useGetSymbolsData([symbol])

    return <div>SymbolDetails for {symbol}</div>
}

export default SymbolDetails
