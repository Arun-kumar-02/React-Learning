import { useState } from "react";
function Button(){
    const[count, setCount] =useState(0);
    function increment(){
        setCount(count+1)
        console.log(count)
    }
    return(
        <button onClick={increment}>Count: {count}</button>
    )
}

export default Button