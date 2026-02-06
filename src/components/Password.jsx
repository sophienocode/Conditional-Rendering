const ValidPassword = () =>
    <h1>Valid  Password</h1> 

const InvalidPassword = () =>
    <h1>Invalid Password</h1>   

export default function 
Password({isValid}) {

    {/*
    if(isValid) {

    return <ValidPassword />  
    }


    return <InvalidPassword  />    
    */}

    {/*
    👉 Se isValid for true, retorna <ValidPassword />
    👉 Se isValid for false, retorna <InvalidPassword />

    */}

    return isValid ? <ValidPassword /> :
    <InvalidPassword />

    



  
}
