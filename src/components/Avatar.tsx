import {useDispatch, useSelector} from "react-redux";
import {changeAvatar} from "../features/user/userSlice.ts";
import type {AppDispatch, RootState} from "../app/store.ts";

interface Props {
    size?: string
}

const Avatar = ({size}: Props) => {
    const {name, avatar} = useSelector((state:RootState) => state.user) ;
    const dispatch = useDispatch<AppDispatch>();

    return (
        <img
            onClick={() => {
                const url = prompt("Enter new avatar url");
                dispatch(changeAvatar(url!));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar + ""}
            alt={name}
        />
    );
};

export default Avatar;