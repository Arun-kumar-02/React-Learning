

function Content(Props)
{
    console.log(Props);
    const {} = Props;

    return (
        
        <h1>{Props.data}</h1>
    )
}

export default Content;