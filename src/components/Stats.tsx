import Avatar from "./Avatar.tsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStats} from "../features/stats/statsSlice.ts";
import type {RootState} from "../app/store.ts";

const Stats = () => {
    const {user, stats} = useSelector((state: RootState) => state);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                <p>Name: {user.name}</p>
            </div>
            <div className={'stats'}>
                <div
                    onClick={() =>
                        dispatch(changeStats({statsType: "followers", sum: +1}))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: "followers", sum: -1}))
                    }}>Followers: {stats.followers}</div>
                <div
                    onClick={() =>
                        dispatch(changeStats({statsType: "following", sum: +1}))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: "following", sum: -1}))
                    }}>Following: {stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;