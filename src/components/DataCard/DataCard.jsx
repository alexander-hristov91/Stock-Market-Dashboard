import { Typography } from "@mui/material"
import Grid from "@mui/material/Grid2"
import Paper from "@mui/material/Paper"
import { styled } from "@mui/material/styles"
import PropTypes from "prop-types"
import { memo } from "react"

const DataCard = ({ label, entries }) => {
    const StyledDataCard = styled(Paper)(({ theme }) => ({
        backgroundColor: "#f9f9f9",
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: "left",
        color: theme.palette.text.secondary,
        ...theme.applyStyles("dark", {
            backgroundColor: "#1A2027",
        }),
    }))

    return (
        <StyledDataCard>
            <Typography variant="h5" gutterBottom>
                {label}
            </Typography>
            <Grid container spacing={2}>
                {entries.map(({ key, label, value, size }) => (
                    <Grid key={key} size={size}>
                        <Typography variant="body1">
                            <strong>{label}</strong> {value}
                        </Typography>
                    </Grid>
                ))}
            </Grid>
        </StyledDataCard>
    )
}

DataCard.propTypes = {
    label: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(
        PropTypes.shape({
            key: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            value: PropTypes.any.isRequired,
        }),
    ).isRequired,
}

export default memo(DataCard)
