import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

export const MapView = ({ lat, lng }) => (
    <div className="w-full h-full rounded-xl overflow-hidden border border-cyan-500/30">
        <MapContainer center={[lat, lng]} zoom={14} style={{ height: '100%', width: '100%', background: '#0f172a' }} zoomControl={false}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            <CircleMarker center={[lat, lng]} pathOptions={{ color: '#06b6d4', fillColor: '#06b6d4', fillOpacity: 0.7 }} radius={8}>
                <Popup className="bg-slate-900 text-cyan-50 border border-cyan-500">
                    Lat: {lat} <br/> Lng: {lng}
                </Popup>
            </CircleMarker>
        </MapContainer>
    </div>
);