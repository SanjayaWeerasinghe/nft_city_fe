import { SET_HOME } from "../types/home";

const INITIAL_STATE = {
    comment: {}
}

function nftReducer(state = INITIAL_STATE, action) {
    switch(action.type) {
        case SET_HOME: {
            return { ...state, home: { ...state.home, ...action.payload } }
        }
        default: {
            return state;
        }
    }
}

export default homeReducer;