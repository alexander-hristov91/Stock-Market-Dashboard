// Lightweight Charts™ Example: Floating Tooltip
// https://tradingview.github.io/lightweight-charts/tutorials/how_to/tooltips

const toolTipWidth = 80
const toolTipHeight = 50
const toolTipMargin = 15

export const addToolTip = (attachTo, colors) => {
    const toolTip = document.createElement("div")

    // Create and style the tooltip html element
    toolTip.style.width = "fit-content"
    toolTip.style.height = toolTipHeight + "px"
    toolTip.style.lineHeight = "0px"
    toolTip.style.fotSize = "12px"
    toolTip.style.padding = "8px"

    toolTip.style.display = "none"
    toolTip.style.alignItems = "center"
    toolTip.style.position = "absolute"
    toolTip.style.left = "12px"

    toolTip.style.background = "white"
    toolTip.style.color = "black"

    toolTip.style.border = "2px solid"
    toolTip.style.borderColor = colors.lineColor
    toolTip.style.borderRadius = "25px"
    toolTip.style.borderBottomLeftRadius = "0px"

    toolTip.style.boxSizing = "border-box"
    toolTip.style.textAlign = "left"
    toolTip.style.zIndex = "1000"
    toolTip.style.pointerEvents = "none"
    toolTip.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif"
    toolTip.style.WebkitFontSmoothing = "antialiased"
    toolTip.style.MozOsxFontSmoothing = "grayscale"

    attachTo.appendChild(toolTip)

    return toolTip
}

export const removeOldToolTips = (toolTipRefs) => {
    // Can't remove the last child, why is that?
    toolTipRefs.current.forEach(({ ref }) => ref.parentNode.removeChild(ref))
    toolTipRefs.current = []
}

export const moveToolTip = (container, chart, seriesRefs, toolTipRefs) => {
    // update tooltip
    chart.subscribeCrosshairMove((param) => {
        if (param.point === undefined || !param.time || param.point.x < 0 || param.point.x > container.clientWidth || param.point.y < 0 || param.point.y > container.clientHeight) {
            toolTipRefs.forEach(({ ref }) => (ref.style.display = "none"))
        } else {
            seriesRefs.forEach(({ seriesIndex, symbol, currency, colors, series }) => {
                const { ref: toolTip } = toolTipRefs.find(({ name, ref }) => name === symbol)
                toolTip.style.display = "flex"

                // param.seriesData is an instance of Map, so it's index and the seriesRefs index will always match
                const data = Array.from(param.seriesData.values())[seriesIndex]

                const price = data && data.value ? data.value : 0

                toolTip.innerHTML = `<div style="color: ${colors.lineColor}">
                                        <p>${symbol}</p>
                                        <p>${currency}:${price}</p>
                                    </div>`

                const coordinate = series.priceToCoordinate(price)

                let shiftedCoordinate = param.point.x //- 50 // move the toolTip left/right of the point on the line
                if (coordinate === null) return

                shiftedCoordinate = Math.max(0, Math.min(container.clientWidth - toolTipWidth, shiftedCoordinate))

                // Position of the point on the line
                const coordinateY =
                    coordinate - toolTipHeight > 0
                        ? coordinate - toolTipHeight
                        : Math.max(0, Math.min(container.clientHeight - toolTipHeight - toolTipMargin, coordinate + toolTipMargin))

                toolTip.style.left = shiftedCoordinate + "px"
                toolTip.style.top = coordinateY + "px"
            })
        }
    })
}
