import { useState } from "react";
import Header from "./Header";
//import Profile,{Login,Setting,PasswordInc} from "./UserComponent";
//import Basice from "./UserComponent";
//import ToDos from "./ToDos";Basice
import User from './User';
import College from './College';


function App(){
  let name="Mohan";
  let age=25;
  let email="mohan@gmail.com";
  //Props with Object Componets
  const userObj={
    name: "Mohan Sharma",
    age: 25,
    email:"mohan@gmail.com",
    contestNo:6306673715,
  }
   const userObj2={
    name: "Peter",
    age: 25,
    email:"Peter@gmail.com",
    contestNo:99000343,
  }
  let collegeNames=[`IEt`,`DU`,`NIT`,`MIT`];
  return(
    <div>
      <Toggle/>
    <Profile/>
    <Login/>
    <Setting/>
    <h1>{PasswordInc}</h1> 
    <ToDos/>
    
    <Basice/> 
     { Props/* components */}
     <User name={"Mohan Sharma"} age={25} contect={6306673715} email={"mohan@gmail.com"}/>
   <User name={name} age={age} email={email}/>
     <College Name={collegeNames[3]}/>
    <User  user={userObj}/>
     <User  user={userObj2}/>
     
    </div>
  );
}

export default App;