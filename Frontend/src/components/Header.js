import React, { useState, useEffect } from 'react';

const Header = () => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const options = {
                timeZone: 'Asia/Kolkata',
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };
            setTime(new Intl.DateTimeFormat('en-US', options).format(now));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center w-full flex-shrink-0">
            <div className="flex items-center gap-3">
                <div className="bg-red-500/10 p-2 rounded-lg">
                    <i className="fa-solid fa-fire-flame-curved text-2xl text-red-500"></i>
                </div>
                <div>
                    <h1 className="text-xl font-extrabold text-white">Forest Fire Decision Support System</h1>
                    <p className="text-xs text-slate-400">Uttarakhand Forest Dept. (AI/ML Dashboard)</p>
                </div>
            </div>
            <div className="text-right bg-slate-800 p-2 rounded-lg shadow-md border border-slate-700 hidden sm:block">
                <p className="font-semibold text-sm text-slate-200">{time}</p>
                <p className="text-xs text-slate-400">
                    <i className="fas fa-map-marker-alt mr-1 text-cyan-400"></i> Dehradun, Uttarakhand, India
                </p>
            </div>
        </header>
    );
};

export default Header;