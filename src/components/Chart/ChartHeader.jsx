import { Box, Typography } from "@mui/material"
import PropTypes from "prop-types"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"

const ChartHeader = ({ symbolsDetails }) => {
    if (!symbolsDetails || !Array.isArray(symbolsDetails) || symbolsDetails.length === 0) return null
    const symbols = symbolsDetails.map(({ metaData }) => metaData.symbol).join("/")
    return (
        <Box sx={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: "1rem" }}>
            <Typography variant="h5">{symbols}</Typography>
            <Typography>{`Monthly records Updated at: ${symbolsDetails[0].metaData.lastRefreshed} ${symbolsDetails[0].metaData.timeZone}`}</Typography>
        </Box>
    )
}

ChartHeader.propTypes = {
    symbolsDetails: PropTypes.arrayOf(symbolDataFormatterResType),
}

export default ChartHeader
