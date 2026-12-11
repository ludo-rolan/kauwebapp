'use client';

import React, { useEffect, useLayoutEffect, useRef } from "react";
import './canvas.css';

export default function DrawRectangle () {
    const ref = useRef(null);
    useLayoutEffect(() => {
        const canvas = ref!.current;
        const ctx = canvas!.getContext("2d");
        ctx.reset();
        ctx.beginPath();
        ctx.fillStyle = 'yellowgreen';
        ctx.roundRect(0,0,640,480,16);
        ctx.fill();
    });

    return <canvas className="canvashero" ref={ref} />
}