import React from 'react';
import { OrientationViewer } from '../features/orientation/OrientationViewer';

export const Orientation = ({ data, orientationRef }) => (
    <div className="p-4 h-[calc(100vh-80px)] max-w-screen-xl mx-auto flex flex-col">
        <div className="bg-slate-900 border border-cyan-500/30 px-4 py-2 rounded-t-lg flex justify-between items-center z-10">
            <h2 className="font-semibold text-cyan-400 tracking-wider">3D SPATIAL ORIENTATION</h2>
            <div className="flex gap-4 font-mono text-xs text-slate-400">
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    PITCH: <span className="text-cyan-400">{data?.pitch?.toFixed(1) || 0}°</span>
                </span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    YAW: <span className="text-cyan-400">{data?.yaw?.toFixed(1) || 0}°</span>
                </span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    ROLL: <span className="text-cyan-400">{data?.roll?.toFixed(1) || 0}°</span>
                </span>
            </div>
        </div>
        <div className="flex-grow relative border-x border-b border-cyan-500/20 rounded-b-lg">
            {/* 120Hz Ref passed here */}
            <OrientationViewer orientationRef={orientationRef} />
        </div>
    </div>
);