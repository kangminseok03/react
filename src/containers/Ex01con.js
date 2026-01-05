import { useState } from "react";
import Ex01com from "../components/Ex01com";


function Ex01con(){
    const [num , setting ] = useState(100)
    
    //let num = 100;
    const setNum = () => {
        //num += 1;
        setting ( num + 1 )
        console.log( num )
    }
    return(<>
        <Ex01com num={num} setNum={setNum} />
    </>)
}
export default Ex01con;