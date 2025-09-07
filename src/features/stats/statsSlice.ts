import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export interface StatsState {
    followers : number,
    following : number
}


export type StatsKeys = keyof StatsState;  // 'followers' | 'following'


export interface ChangeStatsPayload {
    statsType : StatsKeys,
    sum : number
}
const initialState : StatsState= {
    followers : 0,
    following : 0
}
const statsSlice = createSlice({
    name : 'stats',
    initialState,
    reducers : {
        changeStats : (state,action: PayloadAction<ChangeStatsPayload>) => {
            const {statsType, sum} = action.payload;
            const next = state[statsType] + sum;
            state[statsType] = Math.max(0, next);
        },

        setStats : (state,action: PayloadAction<StatsState>) => {
            state.followers = Math.max(0, state.followers + action.payload.followers) ;
            state.following = Math.max(0, state.following + action.payload.following) ;
        }
    }
})

export const { changeStats, setStats } = statsSlice.actions;
export default statsSlice.reducer;