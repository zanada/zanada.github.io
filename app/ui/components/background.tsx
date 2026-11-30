"use client";

import React, { useEffect, useRef, useState } from "react";
import createREGL from "regl";

import fragmentShader from "../shaders/background.frag";
import blueNoise from "../shaders/dither/patterns/BlueNoise_L_32.png";

const Background: React.FC = () => {
	const pixelSize = 32.0;
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [windowPixelHeight, setWindowPixelHeight] = useState(0); 
	const [windowPixelWidth, setWindowPixelWidth] = useState(0); 

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		// Initialize regl with the canvas
		const regl = createREGL({
			canvas: canvas,
			attributes: {
				antialias: true, alpha: true,
			},
		});

		const noiseTexture = regl.texture({
			width: 1,
			height: 1,
			data: new Uint8Array([158, 0, 0, 255]), // RGBA black
			mag: 'nearest',
			min: 'nearest',
			wrapS: 'repeat',
			wrapT: 'repeat'
		});

		const img = new Image();
		img.src = blueNoise.src;
		img.onload = () => {
			noiseTexture({
				data: img,
				width: img.width,
				height: img.height,
				wrap: "repeat",
				mag: 'nearest',
				min: 'nearest'
			});
		};

		const resize = () => {
			// 1. Sync canvas internal pixel dimensions with its CSS/offset size
			// Using devicePixelRatio ensures it stays sharp on Retina displays
			const width = Math.ceil((window.visualViewport?.width || window.innerWidth)/2.0 / pixelSize);
			const height = Math.ceil((window.visualViewport?.height || window.innerHeight)/2.0 / pixelSize);
			setWindowPixelWidth(width);
			setWindowPixelHeight(height);
			canvas.width = width;
			canvas.height = height;
		};

		const handleScroll = () => {
			const scrollY = window.visualViewport?.pageTop ?? window.scrollY;
			const subPixelOffset = -(scrollY % pixelSize);
			canvas.style.transform = `translate3d(0, ${subPixelOffset}px, 0)`;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		if (window.visualViewport) {
			window.visualViewport.addEventListener('scroll', handleScroll, { passive: true });
		}
		window.addEventListener("resize", resize);
		if (window.visualViewport) {
			window.visualViewport.addEventListener('resize', resize);
		}
		resize(); // call once initially

		// Define the drawing command
		const drawBackground = regl({
			// Vertex Shader: A full-screen triangle
			vert: `
			precision highp float;
			attribute vec2 position;
			void main() {
			gl_Position = vec4(position, 0, 1);
			}
		`,

			// Fragment Shader
			frag: fragmentShader,

			attributes: {
				// Creates a single large triangle that covers the screen
				position: [[-1, -1], [4, -1], [-1, 4]],
			},

			uniforms: {
				u_time: ({ tick }) => tick * 0.01,
				u_scroll: () => Math.floor((window.visualViewport?.pageTop ?? window.scrollY) / pixelSize),
				u_resolution: ({ drawingBufferWidth, drawingBufferHeight }) => [drawingBufferWidth, drawingBufferHeight],
				u_noiseTexture: () => noiseTexture,
				u_noiseTextureSize: () => noiseTexture.width
			},

			count: 3,
		});

		// The Render Loop
		const frame = regl.frame(() => {
			regl.clear({
				color: [0, 0, 0, 0],
				depth: 1,
			});
			drawBackground();
		});

		return () => {
			window.removeEventListener("scroll", handleScroll)
			if (window.visualViewport) {
				window.visualViewport.removeEventListener('scroll', handleScroll);
			}
			window.removeEventListener("resize", resize);
			if (window.visualViewport) {
				window.visualViewport.removeEventListener('resize', resize);
			}
			frame.cancel();
			regl.destroy();
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			style={{height: `calc(${windowPixelHeight * pixelSize}px)`,
					width: `calc(${windowPixelWidth * pixelSize}px)`}}
			className="fixed top-8 left-4 -z-10 pointer-events-none bg-transparent [image-rendering:crisp-edges]"
		/>
	);
};

export default Background;