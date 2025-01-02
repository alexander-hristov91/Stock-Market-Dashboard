// Lightweight Charts™ Example: Legend
// https://tradingview.github.io/lightweight-charts/tutorials/how_to/legends

import { DECIMAL_PRECISION } from "../../app/constants"

export const addLegendContainer = (container) => {
    const legend = document.createElement("div")

    legend.style.position = "absolute"
    legend.style.left = "12px"
    legend.style.top = "12px"
    legend.style.zIndex = 1

    container.appendChild(legend)

    return legend
}

export const addLegend = (legendContainer, symbol, colors) => {
    const legend = document.createElement("div")

    legend.innerHTML = symbol

    legend.style.fontSize = "14px"
    legend.style.fontFamily = "sans-serif"
    legend.style.lineHeight = "18px"
    legend.style.fontWeight = 300
    legend.style.color = colors.lineColor

    legendContainer.appendChild(legend)

    return legend
}

export const removeOldLegend = (legendsRefs) => {
    // Can't remove the last child, why is that?
    legendsRefs.current.forEach(({ ref }) => ref.parentNode.removeChild(ref))
    legendsRefs.current = []
}

export const updateLegend = (container, chart, seriesRefs, legendsRefs) => {
    chart.subscribeCrosshairMove((param) => {
        if (param.point === undefined || !param.time || param.point.x < 0 || param.point.x > container.clientWidth || param.point.y < 0 || param.point.y > container.clientHeight) {
            legendsRefs.forEach(({ ref, name }) => (ref.innerHTML = `${name}: <strong>0</strong>`))
        } else {
            seriesRefs.forEach(({ seriesIndex, symbol }) => {
                // param.seriesData is an instance of Map, so it's index and the seriesRefs index will always match
                const data = Array.from(param.seriesData.values())[seriesIndex]

                const { ref: legend } = legendsRefs.find(({ name }) => name === symbol)

                const price = data && data.value ? data.value : 0

                const priceFormatted = price.toFixed(DECIMAL_PRECISION)

                legend.innerHTML = `${symbol}: <strong>${priceFormatted}</strong>`
            })
        }
    })
}
