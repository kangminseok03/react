function Quiz01com({number,plusNum,subNum}){
    return(<>
        {number}
        <hr></hr>
        <button onClick={plusNum}>+</button>
        <button onClick={subNum}>-</button>
    </>)
}
export default Quiz01com;