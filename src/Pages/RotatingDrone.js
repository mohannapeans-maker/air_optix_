import { useState } from "react";
import drone from "../camera.png";
import "./Dashboard.css";

function RotatingDrone() {
    const [rotation, setRotation] = useState(0);
    const [isDragging, setDragging] = useState(false);
    const [lastX, setLastX] = useState(0);

    const startDrag = (e) => {
        setDragging(true);
        setLastX(e.clientX || e.touches[0].clientX);
    };

    const onDrag = (e) => {
        if (!isDragging) return;

        const clientX = e.clientX || e.touches[0].clientX;
        const delta = clientX - lastX;
        setLastX(clientX);
        setRotation((prev) => prev + delta * 0.5);
    };

    const stopDrag = () => setDragging(false);

    return (
        <div
            className="hero-drone-frame"
            onMouseDown={startDrag}
            onMouseMove={onDrag}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onTouchStart={startDrag}
            onTouchMove={onDrag}
            onTouchEnd={stopDrag}
        >
            {/* RING 1 */}
            <div className="hud-ring-center" style={{ width: 500, height: 500 }}>
                <div className="hud-ring ring-1"></div>
            </div>

            {/* RING 2 */}
            <div className="hud-ring-center" style={{ width: 420, height: 420 }}>
                <div className="hud-ring ring-2"></div>
            </div>

            {/* RING 3 */}
            <div className="hud-ring-center" style={{ width: 350, height: 350 }}>
                <div className="hud-ring ring-3"></div>
            </div>

            {/* DRONE */}
            <div className="drone-wrapper">
                <img src={drone} alt="Drone" className="drone-image" />
            </div>

        </div>
    );
}

export default RotatingDrone;
