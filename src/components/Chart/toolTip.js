// Lightweight Charts™ Example: Floating Tooltip
// https://tradingview.github.io/lightweight-charts/tutorials/how_to/tooltips

const toolTipWidth = 80
const toolTipHeight = 30
const toolTipMargin = 15

export const addToolTip = (container, toolTip) => {
    // Create and style the tooltip html element
    toolTip.style.width = "fit-content"
    toolTip.style.minWidth = "70px"
    toolTip.style.height = toolTipHeight + "px"
    toolTip.style.padding = "8px"

    toolTip.style.display = "none"
    toolTip.style.alignItems = "center"
    toolTip.style.position = "absolute"
    toolTip.style.left = "12px"

    toolTip.style.boxSizing = "border-box"
    toolTip.style.fotSize = "12px"
    toolTip.style.textAlign = "left"
    toolTip.style.zIndex = "1000"
    toolTip.style.pointerEvents = "none"
    toolTip.style.border = "1px solid"
    toolTip.style.borderRadius = "2px"
    toolTip.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif"
    toolTip.style.WebkitFontSmoothing = "antialiased"
    toolTip.style.MozOsxFontSmoothing = "grayscale"
    toolTip.style.background = "white"
    toolTip.style.color = "black"
    toolTip.style.borderColor = "#2962FF"

    container.appendChild(toolTip)
}

export const moveToolTip = (container, toolTip, chart, seriesRefs, seriesMap) => {
    // update tooltip
    chart.subscribeCrosshairMove((param) => {
        if (param.point === undefined || !param.time || param.point.x < 0 || param.point.x > container.clientWidth || param.point.y < 0 || param.point.y > container.clientHeight) {
            toolTip.style.display = "none"
        } else {
            seriesRefs.forEach(({ mapIndex, series }) => {
                toolTip.style.display = "flex"

                const data = Array.from(param.seriesData.values())[mapIndex]
                //const value = {time: "2000-01-31",value: 112099800}

                const { symbol } = seriesMap.get(mapIndex)

                const price = data && data.value ? data.value : data.close
                toolTip.innerHTML = `<div style="color: ${"#2962FF"}">${symbol}</div>`

                const coordinate = series.priceToCoordinate(price)

                let shiftedCoordinate = param.point.x - 50
                if (coordinate === null) return

                shiftedCoordinate = Math.max(0, Math.min(container.clientWidth - toolTipWidth, shiftedCoordinate))

                // Position of the point on the line
                const coordinateY =
                    coordinate - toolTipHeight - toolTipMargin > 0
                        ? coordinate - toolTipHeight - toolTipMargin
                        : Math.max(0, Math.min(container.clientHeight - toolTipHeight - toolTipMargin, coordinate + toolTipMargin))

                toolTip.style.left = shiftedCoordinate + "px"
                toolTip.style.top = coordinateY + "px"
            })
        }
    })
}
