import CandlestickChartIcon from "@mui/icons-material/CandlestickChart"
import FullscreenIcon from "@mui/icons-material/Fullscreen"
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit"
import RemoveIcon from "@mui/icons-material/Remove"
import ShowChartIcon from "@mui/icons-material/ShowChart"

export const chartSizeOptions = ["small", "mid", "large"]

export const chartSizeButtonsOptions = [
    { type: "small", icon: RemoveIcon },
    { type: "mid", icon: FullscreenExitIcon },
    { type: "large", icon: FullscreenIcon },
]
export const chartTypeButtonsOptions = [
    { type: "candles", icon: CandlestickChartIcon },
    { type: "area", icon: ShowChartIcon },
]
