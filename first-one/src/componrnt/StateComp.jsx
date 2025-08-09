import { useState } from "react"

function StateComp(){
    const [user, setUser] = useState(
        {
            name: "Arun",
            age: 20,
            city: "salem"
        }
    );

    function incrementAge(){
        setUser((pv) => {
            const newobj = {...pv}
            pv.age = pv.age+1;
            return newobj;
        });
    }
    return (
        <div>
            <p>Name : {user.name}</p>
            <p>Age : {user.age}</p>
            <p>city : {user.city}</p>

            <button onClick={incrementAge}>Increment Age</button>
        </div>
    )
}

export default StateComp