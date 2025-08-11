function Comp1(props)
{
    return(
        <>
        <h1>{props.data}</h1>
        <button onClick= {()=>{props.increment(10)}}>Click me</button>
        </>
    )
}

export default Comp1