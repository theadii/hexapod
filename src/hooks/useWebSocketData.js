import { useState, useEffect, useRef } from 'react';

export const useWebSocketData = () => {
    // State for standard UI elements (GPS, Status, Labels)
    const [data, setData] = useState({
        heading: 0,
        altitude: 0,
        pitch: 0,
        roll: 0,
        yaw: 0,
        lat: 18.5204,
        lng: 73.8567,
        status: 'OFFLINE'
    });

    // HIGH-FREQUENCY REF: No re-renders, direct memory access for 120Hz+
    const orientationRef = useRef({ pitch: 0, yaw: 0, roll: 0 });

    useEffect(() => {
        const endpoint = localStorage.getItem('hexapod_ws_endpoint') || 'ws://localhost:8080';
        const ws = new WebSocket(endpoint);

        ws.onopen = () => setData(prev => ({ ...prev, status: 'CONNECTED' }));

        ws.onmessage = (event) => {
            try {
                const parsedData = JSON.parse(event.data);

                // 1. Update the Ref immediately for the 3D loop
                if (parsedData.pitch !== undefined) {
                    orientationRef.current = {
                        pitch: parsedData.pitch,
                        yaw: parsedData.yaw,
                        roll: parsedData.roll
                    };
                }

                // 2. Update React state for the text labels
                setData(prev => ({ ...prev, ...parsedData }));
            } catch (error) {
                console.error("Data error:", error);
            }
        };

        ws.onclose = () => setData(prev => ({ ...prev, status: 'DISCONNECTED' }));
        return () => ws.close();
    }, []);

    // Return both the state and the high-speed ref
    return { data, orientationRef };
};