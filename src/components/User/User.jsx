import { useParams } from "react-router-dom";
const User = () => {
const {userid} = useParams()

    return(
        <div className="bg-gray-600 text-2xl py-2 text-white">User: {userid}</div>
    )
}
export default User;