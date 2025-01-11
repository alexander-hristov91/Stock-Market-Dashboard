import { useEffect, useMemo } from "react"
import { useDispatch } from "react-redux"
import { useAppSelector } from "../app/hooks"
import { useSnackbarModal } from "../components/SnackbarModal/useSnackbarModal"
import { getSymbolsData, selectGetSymbolsDataErrors, selectGetSymbolsDataLoading, selectSymbolsData } from "./dataSlice"
import { areSelectedSymbolsValid, isFrequencyValid } from "./validations"

const useGetSymbolsData = (selectedSymbols, frequency = "monthly") => {
    const dispatch = useDispatch()
    const getSymbolsDataLoading = useAppSelector(selectGetSymbolsDataLoading)
    const symbolsDetails = useAppSelector(selectSymbolsData)
    const errors = useAppSelector(selectGetSymbolsDataErrors)

    const areParamsValid = useMemo(() => {
        return areSelectedSymbolsValid(selectedSymbols) && isFrequencyValid(frequency)
    }, [selectedSymbols, frequency])

    useSnackbarModal({ errors })

    useEffect(() => {
        if (areParamsValid) {
            dispatch(getSymbolsData({ selectedSymbols, frequency }))
        }
    }, [selectedSymbols, frequency, dispatch, areParamsValid])

    const response = useMemo(() => {
        if (!areParamsValid) {
            return null
        }
        return symbolsDetails
    }, [symbolsDetails, areParamsValid])

    return { data: response, loading: getSymbolsDataLoading, error: errors }
}

export default useGetSymbolsData
