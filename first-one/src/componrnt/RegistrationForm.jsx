import { useState } from "react";
function RegistrationForm()
{
  const [name,setUser] = useState("")
  const [email,setEmail] = useState("")
  const [pass,setPass] = useState("")

  function handleName(event){
      setUser(event.target.value);  
  }
  function handleEmail(event){
      setEmail(event.target.value)
  }
  function handlePassword(event){
      setPass(event.target.value)
  }

  function submit(e){
    e.preventDefault();
    console.log(user)
    console.log(email)
    console.log(pass)
  }

    return (
        <div>
            <label>
                userName: 
                <input type="text" name="name" value= {name} onChange={handleName}/>
                <p>Name : {name}</p>
            </label>
            <br />
            <label>
                Gmail: 
                <input type="email" name="email" value= {email} onChange={handleEmail}/>
                <p>email : {email}</p>
            </label>
            <br />
            <label>
                Password: 
                <input type="password" name="password" value= {pass} onChange={handlePassword}/>
                <p>password : {pass}</p>
            </label>
            <br />
            <button onClick={submit}>Submit</button>

        </div>
    )
}
export default RegistrationForm