import React, {useRef} from "react";
function RegistrationFormUn()
{
  const name = useRef();
  const email = useRef();
  const pass = useRef();

  function submit(e){
    e.preventDefault();
    console.log("Name:", name.current.value);
    console.log("Email:", email.current.value);
    console.log("Password:", pass.current.value);

  }

    return (
        <div>
            <label>
                userName: 
                <input type="text" name="name" ref={name}/>

            </label>
            <br />
            <label>
                Gmail: 
                <input type="email" name="email" ref={email}/>
            </label>
            <br />
            <label>
                Password: 
                <input type="password" name="password" ref={pass}/>
            </label>
            <br />
            <button onClick={submit}>Submit</button>

        </div>
    )
}
export default RegistrationFormUn