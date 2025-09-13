import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';

const Main = () => {
    return (
        <div className="mx-w-5xl mx-auto">
        <Header/>
           <Outlet/>
           
        </div>
    );
};

export default Main;