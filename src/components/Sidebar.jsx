import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
    return (
        <div className="w-[280px] bg-white  p-[24px] ">

            <div className="flex items-center gap-[12px] mb-[40px] pl-[8px]">
                <img src="/DMCIcon.svg" alt="DMC Icon" className="w-[32px] h-[32px]" />
                <p className="font-bold text-[20px] text-[#1A202C] ">DMS Portal</p>
            </div>

            <div className="flex flex-col gap-[8px] flex-1">
                <Link to="/dashboard" className="flex items-center gap-[12px] p-[12px] rounded-[12px] bg-white text-[#475569] hover:bg-[#EFF6FF] font-semibold mt-[30px]">
                    <img src="/Dashboard.svg" alt="dashboard" className="" />
                    <p className="text-[14px] text-[#475569]">Dashboard</p>
                </Link>

                <Link to="/dealers" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/dashboard-one.svg" alt="dealers" className="" />
                    <p className="text-[14px] text-[#475569]">Dillerlar</p>
                </Link>

                <Link to="/inventory" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/dillerlar.svg" alt="inventory" className="" />
                    <p className="text-[14px] text-[#475569]">Ombor va inventarizatsiya</p>
                </Link>

                <Link to="/shops" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/market.svg" alt="shops" className="" />
                    <p className="text-[14px] text-[#475569]">Do'konlar</p>
                </Link>

                <Link to="/sales" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/qulyozma.svg" alt="sales" className="" />
                    <p className="text-[14px] text-[#475569]">Savdo va to'lovlar</p>
                </Link>

                <Link to="/reports" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/reports.svg" alt="reports" className="" />
                    <p className="text-[14px] text-[#475569]">Hisobotlar</p>
                </Link>

                <Link to="/admin" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/admin.svg" alt="admin" className="" />
                    <p className="text-[14px] text-[#475569]">Admin</p>
                </Link>
            </div>

            <div className="mt-[300px]">
                <Link to="/settings" className="flex items-center gap-[15px] p-[10px] rounded-[8px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/sozlamalar.svg" alt="settings" className="" />
                    <p className="text-[14px] font-medium text-[#475569]">Sozlamalar</p>
                </Link>
                <Link to="/logout" className="flex items-center gap-[15px] p-[10px] rounded-[8px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC] mt-[10px] font-medium">
                    <img src="/logout.svg" alt="logout" className="" />
                    <p className="text-[14px] font-medium text-[#475569]">Chiqish</p>
                </Link>
            </div>
        </div>
    );
}