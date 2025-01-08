import _ from "lodash"
import PropTypes from "prop-types"
import { objectKeysFormatter } from "./objectKeysFormatter"

/**
 * Accepts the response from alpha vantage and converts the odd "1. symbol" props to "symbol"
 */
export const symbolDataFormatter = (symbolData, intervalString, frequency) => {
    const copy = _.cloneDeep(symbolData)
    const formattedData = {}
    formattedData.metaData = objectKeysFormatter([copy["Meta Data"]])[0]

    formattedData.data = Object.keys(copy[intervalString])
        .map((timeStamp) => {
            const formattedInfo = objectKeysFormatter([copy[intervalString][timeStamp]])[0]
            return {
                timeStamp,
                ...formattedInfo,
            }
        })
        .reverse()

    formattedData.metaData.maxDate = formattedData.data[formattedData.data.length - 1].timeStamp
    formattedData.metaData.minDate = formattedData.data[0].timeStamp
    formattedData.metaData.frequency = frequency

    return formattedData
}

// Find a better way to describe that type, only one of those series will be shown at a time
symbolDataFormatter.propTypes = {
    symbolData: PropTypes.shape({
        "Meta Data": PropTypes.shape({
            "1. Information": PropTypes.string,
            "2. Symbol": PropTypes.string,
            "3. Last Refreshed": PropTypes.string,
            "4. Time Zone": PropTypes.string,
        }),
        "Daily Time Series": PropTypes.string,
        "Weekly Time Series": PropTypes.string,
        "Monthly Time Series": PropTypes.string,
        "Time Series (1min)": PropTypes.string,
        "Time Series (5min)": PropTypes.string,
        "Time Series (15min)": PropTypes.string,
        "Time Series (30min)": PropTypes.string,
        "Time Series (60min)": PropTypes.string,
    }),
    interval: PropTypes.oneOf(["TIME_SERIES_DAILY", "TIME_SERIES_WEEKLY", "TIME_SERIES_MONTHLY"]),
}

// How to specify that this is the response type of symbolDataFormatter?
export const symbolDataFormatterResType = PropTypes.shape({
    metaData: PropTypes.shape({
        Information: PropTypes.string,
        symbol: PropTypes.string,
        lastRefreshed: PropTypes.string,
        timeZone: PropTypes.string,
        maxDate: PropTypes.string,
        minDate: PropTypes.string,
    }),
    data: PropTypes.arrayOf(
        PropTypes.shape({
            timeStamp: PropTypes.string,
            open: PropTypes.string,
            high: PropTypes.string,
            low: PropTypes.string,
            close: PropTypes.string,
            volume: PropTypes.string,
        }),
    ),
})

/*
{
    "Meta Data": {
        "1. Information": "Weekly Prices (open, high, low, close) and Volumes",
        "2. Symbol": "IBM",
        "3. Last Refreshed": "2024-11-29",
        "4. Time Zone": "US/Eastern"
    },
    "Weekly Time Series": {
        "2024-11-29": {
            "1. open": "223.3500",
            "2. high": "230.3600",
            "3. low": "222.6500",
            "4. close": "227.4100",
            "5. volume": "17274177"
        },
        "2024-11-22": {
            "1. open": "207.0000",
            "2. high": "227.2000",
            "3. low": "205.3701",
            "4. close": "222.9700",
            "5. volume": "21386866"
        },
    }
}
*/
