import React, {useState} from 'react'

function MyComponent(){
    const [name,setName]=useState("Guest");
    const [age,setAge]=useState(0);
    const updateName=()=>{
        setName("Rethabile");
        console.log(name)
    }
    const increamentAge=()=>{
        setAge(age+2)
    }

    const [isEmployed,setIsEmployed]=useState(true);
    const toggleIsEmployed=()=>{
        setIsEmployed(!isEmployed)
    }

    return (
        <div>
            <p>
                Name: {name}
            </p>
            <button onClick={updateName}>
                Set Name
            </button>
            <p>
                Name: {age}
            </p>
            <button onClick={increamentAge}>
                Increament Age
            </button>
            <p>
                Is Employed: {isEmployed?"Yes":"No"}
            </p>
            <button onClick={toggleIsEmployed}>
                Increament Age
            </button>
        </div>
    )
}

export default MyComponent;