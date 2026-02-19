import React from 'react';
import { MapView } from '../features/map/MapView';

export const Map = ({ data }) => (
    <div className="p-4 h-[calc(100vh-80px)] max-w-screen-2xl mx-auto">
        <div className="bg-slate-900 border-b border-cyan-500/30 px-4 py-2 rounded-t-lg flex justify-between">
            <h2 className="font-semibold text-cyan-400 tracking-wider">TACTICAL MAP</h2>
            <span className="font-mono text-xs text-slate-400">GPS: {data.lat.toFixed(4)}, {data.lng.toFixed(4)}</span>
        </div>
        <div className="h-[calc(100%-40px)] w-full"><MapView lat={data.lat} lng={data.lng} /></div>
    </div>
);