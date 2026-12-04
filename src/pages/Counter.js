import React, {useState, useCallback} from "react";

const ChildCom = React.memo(({handleClick})=>{
    console.log("Child re-render")
    return(
        <>
            <button onClick={handleClick}>Incremwnt</button>
        </>
    )
})
function Counter(){
    const [count, setCount] = useState(0);
    const handleClick = useCallback(()=>{
        console.log("component re-render")
        setCount(count + 1)
    },[count])

   
    return(
        <>
            <p>{count}</p>
            {/* <button onClick={handleClick}>Increment</button> */}
            <ChildCom handleClick={handleClick}/>
        </>
    )
}

export default Counter;