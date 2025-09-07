import {createSlice} from "@reduxjs/toolkit";

export  interface UserState {
    name: string,
    avatar: string
}

const initialState: UserState = {
    name: 'Monster',
    avatar: "https://gravatar.com/avatar/000?d=monsterid"
}

const userSlice = createSlice({
    name : 'user',
    initialState,
    reducers: {
        changeAvatar: (state, action) => {
            state.avatar = action.payload;
        }
    }
})

export const {changeAvatar} = userSlice.actions;
export default userSlice.reducer;