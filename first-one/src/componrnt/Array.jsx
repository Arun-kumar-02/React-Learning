import { useState } from "react"

function Array(){

    const[arr, setarr] = useState([1,2]);

    function increment(){
        setarr((pv)=>{
            const newarr = [...pv]
            newarr[0] = newarr[0]+1;
            return newarr;
        });
    }

    return(
        <>
        <p>Index 0 : {arr[0]}</p>
        <p>Index 0 : {arr[1]}</p>

        {/* <button disabled = {arr[0]== 10 ? true : false} onClick={increment}>Increment Value</button> */}
        <button style={{display : arr[0] == 10 ? 'none' : 'block'}} onClick={increment}>Increment Value</button>
        </>
    )
}

export default Array