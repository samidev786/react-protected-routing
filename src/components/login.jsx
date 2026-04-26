import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    let [role,setRole] = useState("");
    let navigate = useNavigate()
    const checkAuth = () => {
        let myRole = localStorage.getItem("role")
         if(myRole == "admin"){
            navigate("admin/dashboard")
            }
        else if(myRole == "user"){
           navigate("user/home")
            }
    }
    useEffect(()=>{
     checkAuth();
    },[])
    const Login = () => {
            localStorage.setItem("role",role)
}
  return (
    <>
      <input type="text" placeholder="name"/>
      <input type="text" placeholder="email"/>
      <input type="text" onChange={(e)=>setRole(e.target.value)}  placeholder="role"/>
      <button onClick={Login}>Login</button>
    </>
  );
};
export default Login;
