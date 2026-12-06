const module={exports:{}};importScripts('solvers.js');self.onmessage=e=>self.postMessage(module.exports.solve(e.data));
