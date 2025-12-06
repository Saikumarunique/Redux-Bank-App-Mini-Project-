import { createStore } from "redux";

const InitialState = {
    User: {
        username: 'Saikumar',
        Balance: 25000,
    }
};

export const action = (amt) => ({
    type: 'AddMoney',
    payload: amt,
});

function reducer(state = InitialState, action) {
    switch (action.type) {
        case 'AddMoney':
            return {
                User: {
                    username: state.User.username,
                    Balance: state.User.Balance + action.payload,
                }
            };

        case 'Reset':
            return {
                User: {
                    username: state.User.username,
                    Balance: 0,
                }
            };
        default:
            return state
    }
}

const store = createStore(reducer);
export default store