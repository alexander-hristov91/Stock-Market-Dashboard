import dayjs from "dayjs"

/**
 * Filters a dataset to include only items with a `timeStamp` within the specified date range.
 *
 * @param {Object} data - The input dataset containing a `data` array of items.
 * @param {string|Date|dayjs.Dayjs} fromDate - The start date of the filtering range.
 * @param {string|Date|dayjs.Dayjs} toDate - The end date of the filtering range.
 * @returns {Object} - A deep-cloned object with the `data` array filtered by the specified date range.
 *
 * @example
 * const data = {
 *   data: [
 *     { timeStamp: "2023-01-01" },
 *     { timeStamp: "2023-01-15" },
 *     { timeStamp: "2023-02-01" },
 *   ],
 * };
 * const fromDate = "2023-01-01";
 * const toDate = "2023-01-31";
 * const result = filterByTimeStamp(data, fromDate, toDate);
 * console.log(result);
 * // Output:
 * // {
 * //   data: [
 * //     { timeStamp: "2023-01-01" },
 * //     { timeStamp: "2023-01-15" },
 * //   ],
 * // }
 */
const filterByTimeStamp = (data, fromDate, toDate) => {
    return data.filter((item) => {
        const timeStamp = dayjs(item.time)
        const from = dayjs(fromDate)
        const to = dayjs(toDate)

        // Parameter 4 is a string with two characters; '[' means inclusive, '(' exclusive
        // '()' excludes start and end date (default)
        // '[]' includes start and end date
        // '[)' includes the start date but excludes the stop
        // Granularity offers the precision on start and end inclusive checks.
        // For example including the start date on day precision you should use 'day' as 3rd parameter.
        return timeStamp.isValid() && timeStamp.isBetween(from, to, "day", "[]")
    })
}

export default filterByTimeStamp
