# Classic Galaxy reference

The requested reference is the particle-based Galaxy collision screensaver associated with xlockmore and XScreenSaver. The source records an X11 port in September 1994, standalone XScreenSaver integration in May 1997 and improvements in August 2000.

Reference source inspected: https://raw.githubusercontent.com/Zygo/xscreensaver/master/hacks/galaxy.c (a read-only mirror of XScreenSaver).

The previous implementation moved six analytic spiral images and restarted the scene when any centre exceeded a distance or velocity threshold. Stars could not be stripped from the disks. The replacement is a new JavaScript implementation of the same restricted N-body model: massive centres attract one another; independently integrated, massless star particles respond to all centres. Initial disk velocities combine orbital motion and each centre’s translational motion.

Differences from the C implementation: fixed-step leapfrog integration, softened gravity, WebGL point rendering, smooth camera framing and the existing palette/settings API. It is intended to reproduce the classic interaction and point-star appearance, not be a literal historical binary reproduction or an astrophysical research simulator.

The Galaxies style is look 20 / effects/galaxies.js. Galaxy (look 14) remains the separate single procedural spiral. A complete encounter lasts 48 simulation seconds; speed scales that clock. Escaping stars and fast centres never cause an early restart. Density changes intentionally seed a new population. The index, workbench and imported module share the simulation and renderer.

Checks cover tidal deformation, frame-rate independence, finite state, centre-of-mass conservation, pause and full-cycle restart. The browser suite additionally compiles and renders the particle backend. Original credits and permission are reproduced in ../THIRD_PARTY_NOTICES.md.
