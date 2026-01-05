import { useState } from "react";
import Quiz01com from "../components/Quiz01com";

function Quiz01con(){
    const [num, setNum] = useState( 0 );
    const plusNum = () => {
        setNum( num + 1)
    }
    const subNum = () => {
        setNum ( num - 1)
    }
    return(<>
        <Quiz01com number={num} plusNum={plusNum} subNum={subNum} />
    </>)
}
export default Quiz01con;