import React from 'react';
import Sidebar from '../components/Sidebar.jsx';

export default function Home() {
    return (
        <div className="flex bg-[#F8F9FB] ">
            <Sidebar />
            <div className="flex-1"></div>
        </div>
    );
}