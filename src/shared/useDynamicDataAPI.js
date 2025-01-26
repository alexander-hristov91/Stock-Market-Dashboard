import { useGetDailySymbolDataQuery, useGetMonthlySymbolDataQuery, useGetWeeklySymbolDataQuery } from "./dataApiSlice"
import { isSymbolValid } from "./validations"

const useDynamicDataAPI = (symbol, frequency) => {
    const responseDaily = useGetDailySymbolDataQuery(symbol, { skip: !isSymbolValid(symbol) || frequency !== "daily" })
    const responseWeekly = useGetWeeklySymbolDataQuery(symbol, { skip: !isSymbolValid(symbol) || frequency !== "weekly" })
    const responseMonthly = useGetMonthlySymbolDataQuery(symbol, { skip: !isSymbolValid(symbol) || frequency !== "monthly" })

    if (frequency === "daily") return { ...responseDaily }

    if (frequency === "weekly") return { ...responseWeekly }

    if (frequency === "monthly") return { ...responseMonthly }
}

export default useDynamicDataAPI
