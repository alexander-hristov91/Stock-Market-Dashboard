import { Box, TableCell as MuiTableCell } from "@mui/material"
import { red } from "@mui/material/colors"
import { createTheme, styled } from "@mui/material/styles"

// A custom theme for this app
const theme = createTheme({
    colorSchemes: { light: true, dark: true },
    palette: {
        primary: {
            main: "#556cd6",
        },
        secondary: {
            main: "#19857b",
        },
        error: {
            main: red.A400,
        },
    },
})

export const ContainerBox = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    height: "fit-content",
    minHeight: "100vh",
    width: "100vw",
}))

export const PageContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignSelf: "center",
    alignItems: "center",
    position: "relative",

    width: "100vw",
    maxWidth: "100vw",
    minWidth: "100vw",
}))

export const TableCell = styled(MuiTableCell)(({ theme }) => ({
    whiteSpace: "nowrap", // Prevent wrapping
    overflow: "hidden", // Hide overflowing text
    textOverflow: "ellipsis", // Add ellipsis for overflow
    maxWidth: "200px",
}))

// export const Card = styled(MuiCard)(({ theme }) => ({
//     display: "flex",
//     flexDirection: "column",
//     alignSelf: "center",
//     width: "100%",
//     padding: theme.spacing(4),
//     gap: theme.spacing(2),
//     margin: "auto",
//     boxShadow: "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
//     [theme.breakpoints.up("sm")]: {
//         width: "450px",
//     },
//     ...theme.applyStyles("dark", {
//         boxShadow: "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
//     }),
// }))

// Use it if you think it's ok
// export const LogInContainer = styled(Stack)(({ theme }) => ({
//   height: "calc((1 - var(--template-frame-height, 0)) * 100dvh)",
//   minHeight: "100%",
//   padding: theme.spacing(2),
//   [theme.breakpoints.up("sm")]: {
//     padding: theme.spacing(4),
//   },
//   "&::before": {
//     content: '""',
//     display: "block",
//     position: "absolute",
//     zIndex: -1,
//     inset: 0,
//     backgroundImage: "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
//     backgroundRepeat: "no-repeat",
//     ...theme.applyStyles("dark", {
//       backgroundImage: "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
//     }),
//   },
// }))

export default theme
