import dayjs from "dayjs"
import { DATE_FORMAT } from "../app/constants"

/**
 * Used to decorate the array of multiple symbols data by adding a wrapping object
 * and adding a metaData object that holds general information for all symbols
 * Currently, it only adds the maxDate (the biggest date across all symbols) and minDate (the smallest date across all symbols)
 */
const getTotalMaxAndMinDates = (formattedResponse) => {
    return formattedResponse.reduce(
        (acc, res) => {
            const currentMaxDate = dayjs(res.metaData.maxDate)
            if (acc.metaData.maxDate) {
                const prevMaxDate = dayjs(acc.metaData.maxDate)
                if (currentMaxDate.isAfter(prevMaxDate)) {
                    acc.metaData.maxDate = currentMaxDate.format(DATE_FORMAT)
                }
            } else {
                acc.metaData.maxDate = currentMaxDate.format(DATE_FORMAT)
            }

            const currentMinDate = dayjs(res.metaData.minDate)
            if (acc.metaData.minDate) {
                const prevMinDate = dayjs(acc.metaData.minDate)
                if (currentMinDate.isBefore(prevMinDate)) {
                    acc.metaData.minDate = currentMinDate.format(DATE_FORMAT)
                }
            } else {
                acc.metaData.minDate = currentMinDate.format(DATE_FORMAT)
            }

            return acc
        },
        { metaData: { maxDate: null, minDate: null }, data: formattedResponse },
    )
}

export default getTotalMaxAndMinDates
