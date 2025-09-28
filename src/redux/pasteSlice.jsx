import { createSlice } from "@reduxjs/toolkit"
import toast from "react-hot-toast";

const initialState = {
    // If data is present in local storage then by parsing we fetch the data else we'll take empty array
    pastes: localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : []
}
export const pasteReducer = createSlice({
    name: 'paste',
    initialState,
    reducers: {
        addToPastes: (state, action) => {
            const paste = action.payload;
            const existingPaste = state.pastes.find((item) => item.title === paste.title);
            if (existingPaste) {
                toast.error("A paste with this title already exists!");
                return;
            }
            state.pastes.push(paste);
            localStorage.setItem("pastes", JSON.stringify(state.pastes));
            toast.success("Paste created successfully")
        },
        updateToPastes: (state, action) => {
            const paste = action.payload;
            const index = state.pastes.findIndex((item) => item._id === paste._id);

            if(index >=0){
                state.pastes[index] = paste;
                localStorage.setItem("pastes", JSON.stringify(state.pastes))

                toast.success("Paste Updated!");
            }
        },
        resetAllPastes: (state, action) => {
            state.pastes = [];
            localStorage.removeItem("pastes");
        },
        removeFromPastes: (state, action) => {
            const pasteId = action.payload;
            console.log(pasteId);
            const index = state.pastes.findIndex((item) => item._id === pasteId);
            if(index >=0){
                state.pastes.splice(index,1);
                localStorage.setItem("pastes", JSON.stringify(state.pastes))
                toast.success("Paste deleted")
            }
        },
    },
})

export const {addToPastes, updateToPastes, resetAllPastes, removeFromPastes} = pasteReducer.actions

export default pasteReducer.reducer