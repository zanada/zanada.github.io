precision highp float;

float cnoise3(vec3 p);
float snoise3(vec3 p);
float pnoise3(vec3 p);
float bayer2(vec2 coords);
float bayer4(vec2 coords);
float halftone4(vec2 coords);
#pragma glslify: cnoise3 = require('glsl-noise/classic/3d')
#pragma glslify: snoise3 = require('glsl-noise/simplex/3d')
#pragma glslify: pnoise3 = require('glsl-noise/periodic/3d')
#pragma glslify: bayer2 = require('./dither/bayer2.glsl')
#pragma glslify: bayer4 = require('./dither/bayer4.glsl')
#pragma glslify: halftone4 = require('./dither/halftone4.glsl')
#pragma glslify: halftone3 = require('./dither/halftone3.glsl')

uniform float u_time;
uniform float u_scroll;
uniform vec2 u_resolution;
uniform sampler2D u_noiseTexture;
uniform float u_noiseTextureSize;

void main() {
	vec2 coordFlipped = gl_FragCoord.xy;
	coordFlipped.y = u_resolution.y - coordFlipped.y;

	vec2 worldCoord = vec2(coordFlipped.x, coordFlipped.y + u_scroll);

	// Simple example logic using scroll and time
	float value = (1.0 + cnoise3(vec3(worldCoord * 0.16, 0.0/15.0))) * 0.5;
	//value = pow(value, 4.0) * 2.0 - 0.3;
	gl_FragColor = vec4(vec3(value), 1.0);
	return;
	//value = texture2D(u_noiseTexture, worldCoord / u_noiseTextureSize).r;

	float threshold = bayer2(worldCoord);//texture2D(u_noiseTexture, worldCoord / u_noiseTextureSize).r;

	if (value < threshold) discard;
	gl_FragColor = vec4(vec3(0.82, 0.741, 0.812), 1.0);
}
//float(value > threshold)
//(0.624, 0.435, 0.761)
//(0.82, 0.741, 0.812)