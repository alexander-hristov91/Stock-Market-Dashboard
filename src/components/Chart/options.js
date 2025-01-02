import { CrosshairMode, LineStyle } from "lightweight-charts"

export const noData = {
    height: 100,
    watermark: {
        visible: true,
        fontSize: 24,
        horzAlign: "center",
        vertAlign: "center",
        color: "rgba(171, 71, 188, 0.5)",
        text: "No Data",
    },
}

export const loading = {
    watermark: {
        visible: true,
        fontSize: 24,
        horzAlign: "center",
        vertAlign: "center",
        color: "rgba(171, 71, 188, 0.9)",
        text: "Loading...",
        backgroundColor: "transparent",
    },
}

export const smallChart = {
    height: 100,
}

export const midChart = {
    height: 400,
}

export const largeChart = {
    height: 500,
}

export const crosshair = {
    crosshair: {
        // Change mode from default 'magnet' to 'normal'.
        // Allows the crosshair to move freely without snapping to datapoints
        mode: CrosshairMode.Normal,

        // Vertical crosshair line (showing Date in Label)
        vertLine: {
            width: 8,
            color: "#C3BCDB44",
            style: LineStyle.Solid,
            labelBackgroundColor: "#9B7DFF",
        },

        // Horizontal crosshair line (showing Price in Label)
        horzLine: {
            color: "#9B7DFF",
            labelBackgroundColor: "#9B7DFF",
        },
    },
}

export const priceFormatter = (currency) => {
    // Get the current users primary locale
    const currentLocale = window.navigator.languages[0]
    // Create a number format using Intl.NumberFormat
    const myPriceFormatter = Intl.NumberFormat(currentLocale, {
        style: "currency",
        currency: currency, // Currency for data points
    }).format

    return {
        localization: {
            priceFormatter: myPriceFormatter,
        },
    }
}

export const applyTheme = (theme) => {
    return {
        borderColor: theme === "light" ? "red" : "red",
        layout: {
            textColor: theme === "light" ? "black" : "white",
            background: { type: "solid", color: theme === "light" ? "white" : "black" },
        },
        grid: {
            vertLines: { color: theme === "light" ? "#b8b8ba" : "#6b6b6d" },
            horzLines: { color: theme === "light" ? "#b8b8ba" : "#6b6b6d" },
        },
    }
}
