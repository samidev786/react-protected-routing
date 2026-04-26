import { Navigate, Outlet } from "react-router-dom";

const ProtectedRouter = (prop) => {
let {allowed} = prop;
let myRole = localStorage.getItem("role");
if(!myRole){
    // if user is not logged in
    return <Navigate to='/'/> 
}
else if(!allowed.includes(myRole)){
    // if role is present but not found in the allowed list 
    if(myRole == "admin"){
    return <Navigate to='/admin/dashboard'/> 
    }
    else if(myRole == "user"){
    return <Navigate to='/user/home'/> 
    }
}
else if(allowed.includes(myRole)){
    // if role is found in the allowed list then send user to requested page
    return <Outlet />
}
}
export default ProtectedRouter;