import { useState } from "react";
import Quiz02com from "../components/Quiz02com";

function Quiz02con(){
    const [msg, setMsg] = useState("")
    const onIn = () => {
        setMsg("들어옴")
    }

    const onOut = () => {
        setMsg("나감")
    }

    return(<>
        <Quiz02con msg={msg} onIn={onIn} onOut={onOut}/>
    </>)
}
export default Quiz02con;