import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { useAppSelector } from "../app/hooks"
import { useSnackbarModal } from "../components/SnackbarModal/useSnackbarModal"
import { getSymbolsData, selectGetSymbolsDataErrors, selectGetSymbolsDataLoading, selectSymbolsData } from "./dataSlice"
import { areSelectedSymbolsValid } from "./validations"

const useGetSymbolsData = (selectedSymbols) => {
    const dispatch = useDispatch()

    const getSymbolsDataLoading = useAppSelector(selectGetSymbolsDataLoading)
    const symbolsDetails = useAppSelector(selectSymbolsData)
    const errors = useAppSelector(selectGetSymbolsDataErrors)

    useSnackbarModal({ errors })
    useEffect(() => {
        if (areSelectedSymbolsValid(selectedSymbols)) {
            dispatch(getSymbolsData({ selectedSymbols }))
        }
    }, [selectedSymbols, dispatch])

    return { data: symbolsDetails.data.length > 0 ? symbolsDetails : null, loading: getSymbolsDataLoading, error: errors }
}

export default useGetSymbolsData
