class Todolist {
}

const initialState: Todolist[] = [];

export const todolistsReducer = (state: Todolist[] = initialState, action: any): Todolist[] => {
    switch (action.type) {
        default:
            return state;
    }
};
