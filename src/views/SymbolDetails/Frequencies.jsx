import PropTypes from "prop-types"
import React, { memo, useMemo } from "react"
import DropDownSelect from "../../components/DropDowns/DropDownSelect"

const Frequencies = ({ frequency, onChange }) => {
    const frequencies = useMemo(
        () => [
            { key: "monthly", text: "Monthly" },
            { key: "weekly", text: "Weekly" },
            { key: "daily", text: "Daily" },
            // !!!!!! DO NOT USE
            // Cased too many issues with the chart and caused infinite re-render
            // { key: "60min", text: "60 min" },
            // { key: "30min", text: "30 min" },
            // { key: "15min", text: "15 min" },
            // { key: "5min", text: "5 min" },
            // { key: "1min", text: "1 min" },
        ],
        [],
    )
    //  <DropDownSelect key={key} label="Interval" notSelected="Interval" value={interval} options={values} onSelect={handleIntervalClick} />
    return <DropDownSelect key="Frequency" label="Frequency" value={frequency} options={frequencies} onSelect={onChange} />
}

Frequencies.propTypes = {
    frequency: PropTypes.string,
    onChange: PropTypes.func,
}

export default memo(Frequencies)
