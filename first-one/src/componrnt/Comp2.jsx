function Comp2()
{
    const items = [
  { id: 1, name: "Arun" },
  { id: 2, name: "kumar" },
  { id: 3, name: "venu" }
];
    return (
        <div>
        <ul>
            {items.map(
                item => <li key={item.id}>{item.name}</li>
            )}
        </ul>
        </div>
    )
}

export default Comp2