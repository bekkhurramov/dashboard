import React from 'react';
import Sidebar from '../components/Sidebar.jsx';

export default function NotFound() {
    return (
        <div className="flex bg-[#F8F9FB] min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col items-center justify-center">
                <p className="text-4xl font-black text-gray-800">Page topilmadi</p>
                <p className="text-gray-500 mt-[20px]">Siz izlayotgan sahifa hali mavjud emas.</p>
            </div>
        </div>
    );
}