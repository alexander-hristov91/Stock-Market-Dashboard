import PropTypes from "prop-types"

/**
 * Accepts the response from alpha vantage and converts the odd "1. symbol" props to "symbol"
 */
export const objectKeysFormatter = (data) => {
    return data.map((result) => {
        const newObject = {}
        Object.keys(result).forEach((key) => {
            // Remove the "1. " part
            const newKey = key.split(" ").slice(1).join("")
            // convert to camelCase
            const camel = newKey.charAt(0).toLocaleLowerCase() + newKey.slice(1)
            newObject[camel] = result[key]
        })

        return newObject
    })
}

objectKeysFormatter.propTypes = {
    data: PropTypes.arrayOf(PropTypes.object).isRequired,
}

/*
        {
            "1. symbol": "BA",
            "2. name": "Boeing Company",
            "3. type": "Equity",
            "4. region": "United States",
            "5. marketOpen": "09:30",
            "6. marketClose": "16:00",
            "7. timezone": "UTC-04",
            "8. currency": "USD",
            "9. matchScore": "1.0000",

            "1. Information": "Monthly Prices (open, high, low, close) and Volumes",
            "2. Symbol": "IBM",
            "3. Last Refreshed": "2024-12-18",
            "4. Time Zone": "US/Eastern"
        },
*/
