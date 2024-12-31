import { createAppSlice } from "../../app/createAppSlice"

const initialState = {
    title: "Message",
    isOpen: false,
    message: "",
    showCancelButton: false,
    navigateOnClose: null,
}

export const appModalSlice = createAppSlice({
    name: "appModal",
    initialState,
    reducers: (create) => ({
        openModal: create.reducer((state, action) => {
            state.title = action.payload.title || "Message"
            state.isOpen = true
            state.message = action.payload.message
            state.showCancelButton = action.payload.showCancelButton || false
            state.navigateOnClose = action.payload.navigateOnClose || null
        }),
        closeModal: create.reducer((state) => {
            state.isOpen = false
            state.message = ""
            state.showCancelButton = false
        }),
    }),
    selectors: {
        selectState: (state) => state,
    },
})

// Action creators are generated for each case reducer function.
export const { openModal, closeModal } = appModalSlice.actions

export const { selectState } = appModalSlice.selectors
