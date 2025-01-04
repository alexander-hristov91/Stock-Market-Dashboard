import { useEffect, useMemo } from "react"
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

    const areSymbolsValid = useMemo(() => {
        return areSelectedSymbolsValid(selectedSymbols)
    }, [selectedSymbols])

    useSnackbarModal({ errors })

    useEffect(() => {
        if (areSymbolsValid) {
            dispatch(getSymbolsData({ selectedSymbols }))
        }
    }, [selectedSymbols, dispatch, areSymbolsValid])

    const response = useMemo(() => {
        if (!areSymbolsValid) {
            return { data: { metaData: null, data: [] }, errors: {} }
        }
        return { data: symbolsDetails, loading: getSymbolsDataLoading, error: errors }
    }, [symbolsDetails, getSymbolsDataLoading, errors, areSymbolsValid])

    return response
}

export default useGetSymbolsData
