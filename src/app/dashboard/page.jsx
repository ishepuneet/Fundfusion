'use client'
import React, { useState } from 'react';
import Business_dashboard from './Business_dashboard';
import Advisor_dashboard from './Advisor_dashboard';
import Investor_dashboard from './Investor_dashboard';
import Banker_dashboard from './Banker_dashboard';

import { HiHome } from "react-icons/hi2";
import { IoBusinessSharp } from "react-icons/io5";
import { RiBankFill } from "react-icons/ri";
import { GiChart } from "react-icons/gi";
import { MdWorkOutline } from "react-icons/md";
import Home_dashboard from './Home_dashboard';


export default function AdvisorPage() {

    const [active, setActive] = useState("home");

    return (
        <div className="relative overflow-hidden  ">
            {/* Background Video */}
            <video
                src="/img/bg-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="fixed inset-0 w-full h-full -z-10 object-cover"
            ></video>

            <div className="text-white flex flex-col md:flex-row max-w-screen-2xl md:p-5 m-auto md:mt-25">
                {/* Sidebar */}
                <aside className="w-full md:w-1/5 p-4 md:h-96 flex md:flex-col items-center md:rounded-4xl md:items-start gap-4 md:gap-8 fixed md:static bottom-0 md:bottom-auto bg-sky-900 md:bg-white/20 md:backdrop-blur-md md:border-none md:z-0 z-10">
                    <h2 className="hidden md:block md:text-xl text-amber-400 mb-6 px-3">
                        Advisor Panel
                    </h2>

                    <ul className="flex md:flex-col justify-around w-full md:w-auto">
                        {[
                            { name: "home", icon: <HiHome /> },
                            { name: "Business", icon: <IoBusinessSharp /> },
                            { name: "Investor", icon: <GiChart /> },
                            { name: "Banker", icon: <RiBankFill /> },
                            { name: "Advisor", icon: <MdWorkOutline /> },
                        ].map((item) => (
                            <li
                                key={item.name}
                                onClick={() => setActive(item.name)}
                                className={`cursor-pointer flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${active === item.name
                                    ? "bg-amber-400 text-black font-semibold"
                                    : "hover:bg-gray-800"
                                    }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="hidden md:inline capitalize">{item.name}</span>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-10 mt-16 md:p-3  md:mt-0 md:bg-white/20 md:backdrop-blur-md md:rounded-4xl transition-all duration-500">
                    <h1 className="text-3xl font-bold mb-6 animate-slideUp">
                        {active === "home" && "Welcome Users 👋"}
                        {active === "Business" && "Business Dashboard 📊"}
                        {active === "Investor" && "Investor Dashboard ⚙️"}
                        {active === "Banker" && "Banker Dashboard ⚙️"}
                        {active === "Advisor" && "Advisor Dashboard 👥"}
                    </h1>

                    {/* Dashboard Content */}
                    {active === "home" && (


                        <div className="transition-transform animate-fadeIn">
                            <Home_dashboard />
                        </div>
                    )}

                    {active === "Business" && (
                        <div className="rounded-xl animate-slideUp">
                            <Business_dashboard />
                        </div>
                    )}

                    {active === "Investor" && (
                        <div className="rounded-xl animate-slideUp">
                            <Investor_dashboard />
                        </div>
                    )}

                    {active === "Banker" && (
                        <div className="rounded-xl animate-slideUp">
                            <Banker_dashboard />
                        </div>
                    )}

                    {active === "Advisor" && (
                        <div className="rounded-xl animate-slideUp">
                            <Advisor_dashboard />
                        </div>
                    )}
                </main>
            </div>


        </div>
    );
}
