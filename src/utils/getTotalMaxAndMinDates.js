import dayjs from "dayjs"

const getTotalMaxAndMinDates = (formattedResponse) => {
    return formattedResponse.reduce(
        (acc, res) => {
            const prevMaxDate = dayjs(acc.metaData.maxDate)
            const currentMaxDate = dayjs(res.metaData.maxDate)
            if (currentMaxDate.isAfter(prevMaxDate)) {
                acc.metaData.maxDate = currentMaxDate.format("YYYY-MM-DD")
            }

            const prevMinDate = dayjs(acc.metaData.minDate)
            const currentMinDate = dayjs(res.metaData.minDate)
            if (currentMinDate.isBefore(prevMinDate)) {
                acc.metaData.minDate = currentMinDate.format("YYYY-MM-DD")
            }

            return acc
        },
        { metaData: { maxDate: "1000-12-20", minDate: "3024-12-20" }, data: formattedResponse },
    )
}

export default getTotalMaxAndMinDates
