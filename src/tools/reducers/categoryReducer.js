import { act } from "react";

const initialState = [];


export const categoryReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_CATEGORY":
            return [...state, action.category];

        case "DELETE_PRODUCT":
            return state.filter(c => c.id !== action.id);

        default:
            return state;
    }
}

