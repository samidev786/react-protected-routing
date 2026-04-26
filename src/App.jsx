import { useState } from 'react';
import './App.css';
import { Routes,Route } from 'react-router-dom';
import Login from './components/login';
import SignUp from './components/signUp';
import AdminDb from './components/adminDb';
import UserHome from './components/userHome';
import ProtectedRouter from './components/protectedRouter';

function App() {
  return(
    <Routes>
    {/* public routes  */}
    <Route path='/' element={<Login />}></Route>
    <Route path='/signUp' element={<SignUp />}></Route>

    {/* protected routes  */}

    {/*1- admin routes  */}
    <Route element={<ProtectedRouter allowed={["admin"]}/>}>
    <Route path='/admin/dashboard' element={<AdminDb />}></Route>
    </Route>

    {/*2- user routes  */}
    <Route element={<ProtectedRouter allowed={["user"]}/>}>
    <Route path='/user/home' element={<UserHome />}></Route>
    </Route>

    </Routes>
  )
}

export default App
