import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Map } from './pages/Map';
import { Orientation } from './pages/Orientation';
import { Settings } from './pages/Settings';
import { Navbar } from './components/Navbar';
import { useWebSocketData } from './hooks/useWebSocketData';

export default function App() {
    // Destructure data and the high-speed ref from your hook
    const { data, orientationRef } = useWebSocketData();

    return (
        <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950">
            <div className="flex-1 overflow-hidden relative">
                <Routes>
                    <Route path="/" element={<Home data={data} />} />
                    <Route path="/map" element={<Map data={data} />} />
                    <Route
                        path="/orientation"
                        element={<Orientation data={data} orientationRef={orientationRef} />}
                    />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </div>
            <div className="flex-shrink-0 relative z-50">
                <Navbar />
            </div>
        </div>
    );
}