import { useEffect, useMemo } from "react"
import { useDispatch } from "react-redux"
import { useAppSelector } from "../app/hooks"
import { useSnackbarModal } from "../components/SnackbarModal/useSnackbarModal"
import { searchSymbols, selectSearchedSymbols, selectSearchSymbolsErrors, selectSearchSymbolsLoading } from "./dataSlice"
import { isSearchInputValid } from "./validations"
/**
 * Custom hook to fetch data from the specified endpoint with a parameter.
 *
 * @param {string} symbol - The parameter to include in the API request.
 * @returns {{ data: any, error: string | null, loading: boolean }}
 */
const useSearchSymbols = (searchInput) => {
    const dispatch = useDispatch()
    const errors = useAppSelector(selectSearchSymbolsErrors)

    const isValid = useMemo(() => {
        return isSearchInputValid(searchInput)
    }, [searchInput])

    let searchErrors = { ...errors }
    if (searchInput && !isValid) {
        const key = `SYMBOL_SEARCH/${searchInput}`
        const searchError = {
            key: `SYMBOL_SEARCH/${searchInput}`,
            severity: "warning",
            message: `'${searchInput}' is not valid.`,
        }
        searchErrors[key] = searchError
    }

    useSnackbarModal({ errors: searchErrors })

    const searchSymbolsLoading = useAppSelector(selectSearchSymbolsLoading)
    const symbols = useAppSelector(selectSearchedSymbols)
    useEffect(() => {
        if (searchInput && isValid) dispatch(searchSymbols(searchInput))
    }, [searchInput, isValid, dispatch])

    return { data: symbols, loading: searchSymbolsLoading, errors }
}

export default useSearchSymbols
