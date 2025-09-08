 import React from 'react'
 import { useState } from 'react'
 export default function RegesterForm() {
    let[name , setname] = useState('');
    let[email , setemail] = useState('');
    let[contactno , setcontactno] = useState('');
    let[Gender , setGender] = useState('');
    let[password , setpassword] = useState('');
    let[confirmpassword , setconfirmpassword] = useState('');
    let[agree, setagree] = useState('');  

    let validation=()=>
    {
        if(name== ' '|| email=='' || contactno == ' '
            || Gender=='' || password=='' || confirmpassword=='' || agree==false  )
            {
                alert("All Fields are Mandatory..")
                return false;
            }
            else
                {
                     return true;
                 }
    }

    let register=(e)=>
    {
        // e.preventDefault(); use for not reload the page
        e.preventDefault();
        console.log(name + " " + email + " " + contactno + " " + Gender + " " + password + " " + confirmpassword + " " + agree);
        if(validation())
        {
            alert("Registation Successfully..")
        }   
        else{
            alert("Registation Failed...")
        }
    }
   return (
     <div>
         
        <form onSubmit={register}>
            <h1><strong>Registation Form</strong></h1>
            <h2>
                Enter Name:<input type='text' onChange={(e)=>{setname(e.target.value)}}></input>
                <br></br>
                <br></br>
                Enter Email:<input type='email' onChange={(e)=>{setemail(e.target.value)}}></input>    
                <br></br>
                <br></br>
                Enter ContactNo : <input type='number' onChange={(e)=>{setcontactno(e.target.value)}}></input>  
                <br></br>
                <br></br>
                Select Gender : 
                <br></br>
                <input type='radio' value= "female"   name = "gender"
                 onChange={(e)=>{setGender(e.target.value)}}></input>Female
                <br></br>
                <input type='radio' value= "male"    name = "gender"
                 onChange={(e)=>{setGender(e.target.value)}}></input>Male
                       <br></br>
                       Enter Password: <input type='password'  
                        onChange={(e)=>{setpassword(e.target.value)}}></input>
                       <br></br>
                       <br></br>

                       Confirm Password : <input type='password'  onChange={(e)=>{setconfirmpassword(e.target.value)}}></input>
                       <br></br>
                       <br></br>
                        <input type='checkbox'onChange={(e)=>{setagree(e.target.checked)}}></input> I Agree All Terms & Conditions..
                        <br></br>

                        <input type='submit' value='register'></input>
            </h2>
            
        </form>

     </div>
   )
 }
 