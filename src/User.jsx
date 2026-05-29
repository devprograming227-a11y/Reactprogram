function User(props){
    
    return(
        <>
        <h1>Name:{props.name}</h1>
        <h1>Age:{props.age}</h1>
        {/* <h1>ContectUS:{props.contect}</h1> */}
        <h2>Email:{props.email}</h2>
        </>
    );
}
export default User;

function User({user}){
    return (
        <>
        <hr />
         <h1>Name:{user.name}</h1>
         <h1>Age:{user.age}</h1>
          <h2>Email:{user.email}</h2>
          <h2>Contect:{user.contestNo}</h2>
          
        </>
    );
}
export default User;

