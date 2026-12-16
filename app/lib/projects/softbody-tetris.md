---
title: "Softbody Tetris Simulation"
type: "project"
date: 2024-08-01
best: true
tools: ["C++", "CMake"]
links:
  - uri: "https://github.com/zanada/cs488"
    type: "code"
thumbnail: "thumbnail_tetris.png"
images: ["softbody_cubes.gif", "softbody_teapot.png"]
description: "Softbody physics simulation with meshless deformations based on shape matching method"
---
Softbody physics simulation with meshless deformations based on shape matching method. Supports collision of multiple objects as well as user interaction via dragging.
 Rendered with a ray tracer optimized to run at near real-time speeds with high triangle count using a SAH Bounding Volume Hierarchy for fast ray-triangle intersection testing.
 Also implemented rasterized rendering, including perspective correct texture mapping.

 ![test](/projects/softbody_teapot.png)
