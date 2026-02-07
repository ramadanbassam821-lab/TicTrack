(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFireworksStore",
    ()=>useFireworksStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
;
const useFireworksStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        isRunning: false,
        startFireworks: ()=>set({
                isRunning: true
            }),
        stopFireworks: ()=>set({
                isRunning: false
            })
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/fireworks-display.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FireworksDisplay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/store.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// --- Configuration Constants ---
const IS_MOBILE = ("TURBOPACK compile-time truthy", 1) ? window.innerWidth <= 640 : "TURBOPACK unreachable";
const IS_DESKTOP = ("TURBOPACK compile-time truthy", 1) ? window.innerWidth > 800 : "TURBOPACK unreachable";
const GRAVITY = 0.9 // Acceleration in px/s²
;
let simSpeed = 1;
const QUALITY_LOW = 1;
const QUALITY_NORMAL = 2;
const QUALITY_HIGH = 3;
const SKY_LIGHT_NONE = 0;
const SKY_LIGHT_DIM = 1;
const SKY_LIGHT_NORMAL = 2;
const COLOR = {
    Red: "#ff0043",
    Green: "#14fc56",
    Blue: "#1e7fff",
    Purple: "#e60aff",
    Gold: "#ffbf36",
    White: "#ffffff"
};
const INVISIBLE = "_INVISIBLE_";
const PI_2 = Math.PI * 2;
const PI_HALF = Math.PI * 0.5;
// --- Global Variables (Simulated Scope) ---
let stageW = 0;
let stageH = 0;
let quality = QUALITY_NORMAL;
let isLowQuality = false;
let isHighQuality = false;
// --- Helper Functions ---
const MyMath = {
    random: (min, max)=>Math.random() * (max - min) + min,
    randomChoice: (arr)=>arr[Math.floor(Math.random() * arr.length)],
    clamp: (val, min, max)=>Math.min(Math.max(val, min), max),
    pointDist: (x1, y1, x2, y2)=>{
        const distX = x2 - x1;
        const distY = y2 - y1;
        return Math.sqrt(distX * distX + distY * distY);
    },
    pointAngle: (x1, y1, x2, y2)=>{
        return Math.atan2(y2 - y1, x2 - x1);
    }
};
const soundManager = {
    baseURL: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/329180/",
    ctx: null,
    sources: {
        lift: {
            volume: 1,
            playbackRateMin: 0.85,
            playbackRateMax: 0.95,
            fileNames: [
                "lift1.mp3",
                "lift2.mp3",
                "lift3.mp3"
            ],
            buffers: []
        },
        burst: {
            volume: 1,
            playbackRateMin: 0.8,
            playbackRateMax: 0.9,
            fileNames: [
                "burst1.mp3",
                "burst2.mp3"
            ],
            buffers: []
        },
        burstSmall: {
            volume: 0.25,
            playbackRateMin: 0.8,
            playbackRateMax: 1,
            fileNames: [
                "burst-sm-1.mp3",
                "burst-sm-2.mp3"
            ],
            buffers: []
        },
        crackle: {
            volume: 0.2,
            playbackRateMin: 1,
            playbackRateMax: 1,
            fileNames: [
                "crackle1.mp3"
            ],
            buffers: []
        },
        crackleSmall: {
            volume: 0.3,
            playbackRateMin: 1,
            playbackRateMax: 1,
            fileNames: [
                "crackle-sm-1.mp3"
            ],
            buffers: []
        }
    },
    async preload () {
        if (this.ctx) return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn("Web Audio API not supported");
            return;
        }
        const promises = [];
        for (const [key, source] of Object.entries(this.sources)){
            if (source.buffers.length > 0) continue;
            source.fileNames.forEach((fileName)=>{
                const url = this.baseURL + fileName;
                const promise = fetch(url).then((res)=>res.arrayBuffer()).then((data)=>this.ctx?.decodeAudioData(data)).then((buffer)=>{
                    if (buffer) source.buffers.push(buffer);
                }).catch((err)=>console.warn(`Failed to load sound ${fileName}`, err));
                promises.push(promise);
            });
        }
        await Promise.all(promises);
    },
    playSound (type, scale = 1) {
        if (!this.ctx || this.ctx.state === 'suspended') return;
        const source = this.sources[type];
        if (!source || source.buffers.length === 0) return;
        const buffer = MyMath.randomChoice(source.buffers);
        const gainNode = this.ctx.createGain();
        // Simple volume calculation
        const initialVolume = source.volume;
        gainNode.gain.value = MyMath.clamp(initialVolume * scale, 0, 1);
        const bufferSource = this.ctx.createBufferSource();
        bufferSource.buffer = buffer;
        // Playback rate
        const initialPlaybackRate = MyMath.random(source.playbackRateMin, source.playbackRateMax);
        bufferSource.playbackRate.value = initialPlaybackRate * (2 - scale);
        bufferSource.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        bufferSource.start(0);
    },
    resume () {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }
};
const Star = {
    drawWidth: 3,
    airDrag: 0.98,
    airDragHeavy: 0.992,
    active: {},
    _pool: [],
    _new () {
        return {
            x: 0,
            y: 0,
            prevX: 0,
            prevY: 0,
            vx: 0,
            vy: 0,
            life: 0,
            fullLife: 0,
            color: "",
            heavy: false,
            visible: true,
            spinAngle: 0,
            spinSpeed: 0,
            spinRadius: 0,
            sparkFreq: 0,
            sparkSpeed: 0,
            sparkTimer: 0,
            sparkColor: "",
            sparkLife: 0,
            sparkLifeVariation: 0,
            strobe: false
        };
    },
    add (x, y, color, angle, speed, life, speedOffX = 0, speedOffY = 0) {
        const instance = this._pool.pop() || this._new();
        instance.visible = true;
        instance.heavy = false;
        instance.x = x;
        instance.y = y;
        instance.prevX = x;
        instance.prevY = y;
        instance.color = color;
        instance.vx = Math.sin(angle) * speed + speedOffX;
        instance.vy = Math.cos(angle) * speed + speedOffY;
        instance.life = life;
        instance.fullLife = life;
        instance.spinAngle = Math.random() * PI_2;
        instance.spinSpeed = 0.8;
        instance.spinRadius = 0;
        instance.sparkFreq = 0;
        instance.sparkSpeed = 1;
        instance.sparkTimer = 0;
        instance.sparkColor = color;
        instance.sparkLife = 750;
        instance.sparkLifeVariation = 0.25;
        instance.strobe = false;
        instance.onDeath = undefined;
        instance.secondColor = undefined;
        instance.transitionTime = undefined;
        instance.colorChanged = false;
        if (!this.active[color]) this.active[color] = [];
        this.active[color].push(instance);
        return instance;
    },
    returnInstance (instance) {
        instance.onDeath?.(instance);
        this._pool.push(instance);
    }
};
const Spark = {
    drawWidth: 0,
    airDrag: 0.9,
    active: {},
    _pool: [],
    _new () {
        return {
            x: 0,
            y: 0,
            prevX: 0,
            prevY: 0,
            vx: 0,
            vy: 0,
            life: 0,
            color: ""
        };
    },
    add (x, y, color, angle, speed, life) {
        const instance = this._pool.pop() || this._new();
        instance.x = x;
        instance.y = y;
        instance.prevX = x;
        instance.prevY = y;
        instance.color = color;
        instance.vx = Math.sin(angle) * speed;
        instance.vy = Math.cos(angle) * speed;
        instance.life = life;
        if (!this.active[color]) this.active[color] = [];
        this.active[color].push(instance);
        return instance;
    },
    returnInstance (instance) {
        this._pool.push(instance);
    }
};
const BurstFlash = {
    active: [],
    _pool: [],
    _new () {
        return {};
    },
    add (x, y, radius) {
        const instance = this._pool.pop() || this._new();
        instance.x = x;
        instance.y = y;
        instance.radius = radius;
        this.active.push(instance);
        return instance;
    },
    returnInstance (instance) {
        this._pool.push(instance);
    }
};
// --- Shell Factory ---
const shellTypes = {
    'Random': (size)=>{
        const keys = Object.keys(shellTypes).filter((k)=>k !== 'Random');
        const key = keys[Math.floor(Math.random() * keys.length)];
        return shellTypes[key](size);
    },
    'Crysanthemum': (size)=>{
        const glitter = Math.random() < 0.25;
        const singleColor = Math.random() < 0.72;
        const color = singleColor ? randomColor({
            limitWhite: true
        }) : [
            randomColor(),
            randomColor({
                notSame: true
            })
        ];
        const pistil = singleColor && Math.random() < 0.42;
        const pistilColor = pistil && makePistilColor(color);
        const secondColor = singleColor && (Math.random() < 0.2 || color === COLOR.White) ? pistilColor || randomColor({
            notColor: color,
            limitWhite: true
        }) : undefined;
        const streamers = !pistil && color !== COLOR.White && Math.random() < 0.42;
        return {
            shellSize: size,
            spreadSize: 300 + size * 100,
            starLife: 900 + size * 200,
            starDensity: glitter ? 1.1 : 1.25,
            color,
            secondColor,
            glitter: glitter ? "light" : "",
            glitterColor: whiteOrGold(),
            pistil,
            pistilColor,
            streamers
        };
    },
    // ... (Other shell types implemented simplified for brevity but enough variety)
    'Willow': (size)=>({
            shellSize: size,
            spreadSize: 300 + size * 100,
            starDensity: 0.6,
            starLife: 3000 + size * 300,
            glitter: "willow",
            glitterColor: COLOR.Gold,
            color: INVISIBLE
        }),
    'Palm': (size)=>{
        const color = randomColor();
        const thick = Math.random() < 0.5;
        return {
            shellSize: size,
            color,
            spreadSize: 250 + size * 75,
            starDensity: thick ? 0.15 : 0.4,
            starLife: 1800 + size * 200,
            glitter: thick ? "thick" : "heavy"
        };
    }
};
function randomColor(options) {
    const colors = Object.values(COLOR);
    let color = colors[Math.floor(Math.random() * colors.length)];
    if (options?.limitWhite && color === COLOR.White && Math.random() < 0.6) color = colors[Math.floor(Math.random() * colors.length)];
    if (options?.notSame) return color;
    return color;
}
function whiteOrGold() {
    return Math.random() < 0.5 ? COLOR.Gold : COLOR.White;
}
function makePistilColor(shellColor) {
    return shellColor === COLOR.White || shellColor === COLOR.Gold ? randomColor({
        notColor: shellColor
    }) : whiteOrGold();
}
class Shell {
    shellSize;
    spreadSize;
    starCount;
    starLife;
    starLifeVariation;
    color;
    glitter;
    glitterColor;
    pistil;
    pistilColor;
    streamers;
    horsetail;
    comet;
    secondColor;
    strobe;
    strobeColor;
    crossette;
    crackle;
    floral;
    fallingLeaves;
    ring;
    constructor(options){
        this.shellSize = options.shellSize;
        this.spreadSize = options.spreadSize;
        this.starLife = options.starLife;
        this.starLifeVariation = options.starLifeVariation || 0.125;
        this.color = options.color || randomColor();
        this.glitter = options.glitter || "";
        this.glitterColor = options.glitterColor || this.color;
        this.pistil = !!options.pistil;
        this.pistilColor = options.pistilColor || "";
        this.streamers = !!options.streamers;
        this.horsetail = !!options.horsetail;
        this.secondColor = options.secondColor;
        this.strobe = !!options.strobe;
        this.strobeColor = options.strobeColor;
        this.crossette = !!options.crossette;
        this.crackle = !!options.crackle;
        this.floral = !!options.floral;
        this.fallingLeaves = !!options.fallingLeaves;
        this.ring = !!options.ring;
        if (!options.starCount) {
            const density = options.starDensity || 1;
            const scaledSize = this.spreadSize / 54;
            this.starCount = Math.max(6, scaledSize * scaledSize * density);
        } else {
            this.starCount = options.starCount;
        }
    }
    launch(x, launchHeight) {
        const width = stageW;
        const height = stageH;
        const hpad = 60;
        const vpad = 50;
        const minHeightPercent = 0.45;
        const minHeight = height - height * minHeightPercent;
        const launchX = x * (width - hpad * 2) + hpad;
        const launchY = height;
        const burstY = minHeight - launchHeight * (minHeight - vpad);
        const launchDistance = launchY - burstY;
        const launchVelocity = Math.pow(launchDistance * 0.04, 0.64);
        this.comet = Star.add(launchX, launchY, typeof this.color === 'string' && this.color !== 'random' ? this.color : COLOR.White, Math.PI, launchVelocity * (this.horsetail ? 1.2 : 1), launchVelocity * (this.horsetail ? 100 : 400));
        this.comet.heavy = true;
        this.comet.spinRadius = MyMath.random(0.32, 0.85);
        this.comet.sparkFreq = 32 / quality;
        this.comet.sparkLife = 320;
        this.comet.sparkLifeVariation = 3;
        if (this.glitter === 'willow' || this.fallingLeaves) {
            this.comet.sparkFreq = 20 / quality;
            this.comet.sparkSpeed = 0.5;
            this.comet.sparkLife = 500;
        }
        this.comet.onDeath = (c)=>this.burst(c.x, c.y);
        soundManager.playSound('lift');
    }
    burst(x, y) {
        soundManager.playSound('burst');
        const speed = this.spreadSize / 96;
        let color;
        let onDeath = null;
        let sparkFreq = 0, sparkSpeed = 0, sparkLife = 0, sparkLifeVariation = 0;
        // Simplified burst mechanics
        if (this.glitter === 'light') {
            sparkFreq = 400;
            sparkSpeed = 0.3;
            sparkLife = 300;
            sparkLifeVariation = 2;
        } else if (this.glitter === 'thick') {
            sparkFreq = 16;
            sparkSpeed = 1.65;
            sparkLife = 1400;
            sparkLifeVariation = 3;
        }
        const starFactory = (angle, speedMult)=>{
            const star = Star.add(x, y, typeof this.color === 'string' ? this.color : randomColor(), angle, speedMult * speed, this.starLife + Math.random() * this.starLife * this.starLifeVariation, 0, -this.spreadSize / 1800 // slight upward drift for standard
            );
            if (this.glitter) {
                star.sparkFreq = sparkFreq;
                star.sparkSpeed = sparkSpeed;
                star.sparkLife = sparkLife;
                star.sparkLifeVariation = sparkLifeVariation;
                star.sparkColor = this.glitterColor;
            }
        };
        // Quick burst pattern
        createBurst(this.starCount, starFactory);
        BurstFlash.add(x, y, this.spreadSize / 4);
    }
}
function createBurst(count, particleFactory) {
    const R = 0.5 * Math.sqrt(count / Math.PI);
    const C = 2 * R * Math.PI;
    const C_HALF = C / 2;
    for(let i = 0; i <= C_HALF; i++){
        const ringAngle = i / C_HALF * PI_HALF;
        const ringSize = Math.cos(ringAngle);
        const partsPerFullRing = C * ringSize;
        const angleInc = PI_2 / partsPerFullRing;
        const angleOffset = Math.random() * angleInc;
        for(let j = 0; j < partsPerFullRing; j++){
            const angle = angleInc * j + angleOffset;
            particleFactory(angle, ringSize);
        }
    }
}
function FireworksDisplay() {
    _s();
    const { isRunning, stopFireworks } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFireworksStore"])();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trailsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const requestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FireworksDisplay.useEffect": ()=>{
            if (isRunning) {
                soundManager.preload().then({
                    "FireworksDisplay.useEffect": ()=>{
                        soundManager.resume();
                    }
                }["FireworksDisplay.useEffect"]);
            }
        }
    }["FireworksDisplay.useEffect"], [
        isRunning
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FireworksDisplay.useEffect": ()=>{
            if (!isRunning || !canvasRef.current || !trailsRef.current) return;
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const trailsCanvas = trailsRef.current;
            const trailsCtx = trailsCanvas.getContext('2d');
            if (!ctx || !trailsCtx) return;
            let currentFrame = 0;
            let autoLaunchTime = 0;
            const resize = {
                "FireworksDisplay.useEffect.resize": ()=>{
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                    trailsCanvas.width = window.innerWidth;
                    trailsCanvas.height = window.innerHeight;
                    stageW = canvas.width;
                    stageH = canvas.height;
                }
            }["FireworksDisplay.useEffect.resize"];
            window.addEventListener('resize', resize);
            resize();
            const launchSequence = {
                "FireworksDisplay.useEffect.launchSequence": ()=>{
                    // "Fireworks comes from both sides together"
                    // Left side
                    const shell1 = new Shell(shellTypes['Crysanthemum'](2));
                    shell1.launch(0.1 + Math.random() * 0.1, 0.7);
                    // Right side
                    setTimeout({
                        "FireworksDisplay.useEffect.launchSequence": ()=>{
                            const shell2 = new Shell(shellTypes['Crysanthemum'](2));
                            shell2.launch(0.9 - Math.random() * 0.1, 0.7);
                        }
                    }["FireworksDisplay.useEffect.launchSequence"], 100);
                    // Center randomized
                    if (Math.random() < 0.5) {
                        setTimeout({
                            "FireworksDisplay.useEffect.launchSequence": ()=>{
                                const shell3 = new Shell(shellTypes['Random'](3));
                                shell3.launch(0.5, 0.9);
                            }
                        }["FireworksDisplay.useEffect.launchSequence"], 800);
                    }
                }
            }["FireworksDisplay.useEffect.launchSequence"];
            const update = {
                "FireworksDisplay.useEffect.update": ()=>{
                    ctx.clearRect(0, 0, stageW, stageH);
                    // Trails background fade
                    trailsCtx.globalCompositeOperation = 'source-over';
                    trailsCtx.fillStyle = `rgba(0, 0, 0, 0.15)`;
                    trailsCtx.fillRect(0, 0, stageW, stageH);
                    trailsCtx.globalCompositeOperation = 'lighten';
                    // Auto launch
                    autoLaunchTime -= 16; // approx 60fps
                    if (autoLaunchTime <= 0) {
                        launchSequence();
                        autoLaunchTime = 2500; // Launch every 2.5s
                    }
                    const activeColors = Object.keys(Star.active);
                    activeColors.forEach({
                        "FireworksDisplay.useEffect.update": (color)=>{
                            const stars = Star.active[color];
                            for(let i = stars.length - 1; i >= 0; i--){
                                const star = stars[i];
                                star.life -= 16;
                                if (star.life <= 0) {
                                    Star.returnInstance(star);
                                    stars.splice(i, 1);
                                    continue;
                                }
                                star.prevX = star.x;
                                star.prevY = star.y;
                                star.x += star.vx;
                                star.y += star.vy;
                                star.vy += GRAVITY * 0.016; // Gravity integration
                                star.vx *= Star.airDrag;
                                star.vy *= Star.airDrag;
                                // Spark trails
                                if (star.sparkFreq > 0) {
                                    star.sparkTimer -= 16;
                                    if (star.sparkTimer < 0) {
                                        star.sparkTimer = star.sparkFreq;
                                        Spark.add(star.x, star.y, star.sparkColor, Math.random() * PI_2, Math.random() * star.sparkSpeed, star.sparkLife);
                                    }
                                }
                                // Draw Star
                                ctx.strokeStyle = star.color;
                                ctx.lineWidth = Star.drawWidth;
                                ctx.beginPath();
                                ctx.moveTo(star.x, star.y);
                                ctx.lineTo(star.prevX, star.prevY);
                                ctx.stroke();
                                // Trail
                                trailsCtx.strokeStyle = star.color;
                                trailsCtx.lineWidth = Star.drawWidth;
                                trailsCtx.beginPath();
                                trailsCtx.moveTo(star.x, star.y);
                                trailsCtx.lineTo(star.prevX, star.prevY);
                                trailsCtx.stroke();
                            }
                        }
                    }["FireworksDisplay.useEffect.update"]);
                    // Comets/Sparks
                    activeColors.forEach({
                        "FireworksDisplay.useEffect.update": (color)=>{
                            const sparks = Spark.active[color];
                            if (!sparks) return;
                            for(let i = sparks.length - 1; i >= 0; i--){
                                const spark = sparks[i];
                                spark.life -= 16;
                                if (spark.life <= 0) {
                                    Spark.returnInstance(spark);
                                    sparks.splice(i, 1);
                                    continue;
                                }
                                spark.prevX = spark.x;
                                spark.prevY = spark.y;
                                spark.x += spark.vx;
                                spark.y += spark.vy;
                                spark.vy += GRAVITY * 0.016;
                                spark.vx *= Spark.airDrag;
                                spark.vy *= Spark.airDrag;
                                // Draw Spark
                                ctx.fillStyle = spark.color;
                                ctx.fillRect(spark.x, spark.y, 2, 2);
                            }
                        }
                    }["FireworksDisplay.useEffect.update"]);
                    // Burst Flashes
                    for(let i = BurstFlash.active.length - 1; i >= 0; i--){
                        const bf = BurstFlash.active[i];
                        const grad = trailsCtx.createRadialGradient(bf.x, bf.y, 0, bf.x, bf.y, bf.radius);
                        grad.addColorStop(0, 'rgba(255,255,255,0.8)');
                        grad.addColorStop(1, 'rgba(255,255,255,0)');
                        trailsCtx.fillStyle = grad;
                        trailsCtx.fillRect(bf.x - bf.radius, bf.y - bf.radius, bf.radius * 2, bf.radius * 2);
                        BurstFlash.returnInstance(bf);
                        BurstFlash.active.splice(i, 1);
                    }
                    requestRef.current = requestAnimationFrame(update);
                }
            }["FireworksDisplay.useEffect.update"];
            requestRef.current = requestAnimationFrame(update);
            // Stop after 8 seconds of fireworks
            const timeout = setTimeout({
                "FireworksDisplay.useEffect.timeout": ()=>{
                    stopFireworks();
                }
            }["FireworksDisplay.useEffect.timeout"], 8000);
            return ({
                "FireworksDisplay.useEffect": ()=>{
                    window.removeEventListener('resize', resize);
                    cancelAnimationFrame(requestRef.current);
                    clearTimeout(timeout);
                }
            })["FireworksDisplay.useEffect"];
        }
    }["FireworksDisplay.useEffect"], [
        isRunning,
        stopFireworks
    ]);
    if (!isRunning) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] pointer-events-none",
        style: {
            background: 'transparent'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: trailsRef,
                className: "absolute inset-0 mix-blend-lighten",
                style: {
                    opacity: 0.5
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/fireworks-display.tsx",
                lineNumber: 750,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "absolute inset-0"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/fireworks-display.tsx",
                lineNumber: 755,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/fireworks-display.tsx",
        lineNumber: 746,
        columnNumber: 9
    }, this);
}
_s(FireworksDisplay, "JLv593C80Xoubq6cIDbGsxpb8xo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFireworksStore"]
    ];
});
_c = FireworksDisplay;
var _c;
__turbopack_context__.k.register(_c, "FireworksDisplay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BailoutToCSR", {
    enumerable: true,
    get: function() {
        return BailoutToCSR;
    }
});
const _bailouttocsr = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-client] (ecmascript)");
function BailoutToCSR({ reason, children }) {
    if (typeof window === 'undefined') {
        throw Object.defineProperty(new _bailouttocsr.BailoutToCSRError(reason), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: false,
            configurable: true
        });
    }
    return children;
} //# sourceMappingURL=dynamic-bailout-to-csr.js.map
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "encodeURIPath", {
    enumerable: true,
    get: function() {
        return encodeURIPath;
    }
});
function encodeURIPath(file) {
    return file.split('/').map((p)=>encodeURIComponent(p)).join('/');
} //# sourceMappingURL=encode-uri-path.js.map
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PreloadChunks", {
    enumerable: true,
    get: function() {
        return PreloadChunks;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
const _workasyncstorageexternal = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)");
const _encodeuripath = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)");
function PreloadChunks({ moduleIds }) {
    // Early return in client compilation and only load requestStore on server side
    if (typeof window !== 'undefined') {
        return null;
    }
    const workStore = _workasyncstorageexternal.workAsyncStorage.getStore();
    if (workStore === undefined) {
        return null;
    }
    const allFiles = [];
    // Search the current dynamic call unique key id in react loadable manifest,
    // and find the corresponding CSS files to preload
    if (workStore.reactLoadableManifest && moduleIds) {
        const manifest = workStore.reactLoadableManifest;
        for (const key of moduleIds){
            if (!manifest[key]) continue;
            const chunks = manifest[key].files;
            allFiles.push(...chunks);
        }
    }
    if (allFiles.length === 0) {
        return null;
    }
    const dplId = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : '';
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: allFiles.map((chunk)=>{
            const href = `${workStore.assetPrefix}/_next/${(0, _encodeuripath.encodeURIPath)(chunk)}${dplId}`;
            const isCss = chunk.endsWith('.css');
            // If it's stylesheet we use `precedence` o help hoist with React Float.
            // For stylesheets we actually need to render the CSS because nothing else is going to do it so it needs to be part of the component tree.
            // The `preload` for stylesheet is not optional.
            if (isCss) {
                return /*#__PURE__*/ (0, _jsxruntime.jsx)("link", {
                    // @ts-ignore
                    precedence: "dynamic",
                    href: href,
                    rel: "stylesheet",
                    as: "style",
                    nonce: workStore.nonce
                }, chunk);
            } else {
                // If it's script we use ReactDOM.preload to preload the resources
                (0, _reactdom.preload)(href, {
                    as: 'script',
                    fetchPriority: 'low',
                    nonce: workStore.nonce
                });
                return null;
            }
        })
    });
} //# sourceMappingURL=preload-chunks.js.map
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@vercel/analytics/dist/next/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Analytics",
    ()=>Analytics2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// src/nextjs/index.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// src/nextjs/utils.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/navigation.js [app-client] (ecmascript)");
"use client";
;
;
// package.json
var name = "@vercel/analytics";
var version = "1.6.1";
// src/queue.ts
var initQueue = ()=>{
    if (window.va) return;
    window.va = function a(...params) {
        (window.vaq = window.vaq || []).push(params);
    };
};
// src/utils.ts
function isBrowser() {
    return typeof window !== "undefined";
}
function detectEnvironment() {
    try {
        const env = ("TURBOPACK compile-time value", "development");
        if ("TURBOPACK compile-time truthy", 1) {
            return "development";
        }
    } catch (e) {}
    return "production";
}
function setMode(mode = "auto") {
    if (mode === "auto") {
        window.vam = detectEnvironment();
        return;
    }
    window.vam = mode;
}
function getMode() {
    const mode = isBrowser() ? window.vam : detectEnvironment();
    return mode || "production";
}
function isDevelopment() {
    return getMode() === "development";
}
function computeRoute(pathname, pathParams) {
    if (!pathname || !pathParams) {
        return pathname;
    }
    let result = pathname;
    try {
        const entries = Object.entries(pathParams);
        for (const [key, value] of entries){
            if (!Array.isArray(value)) {
                const matcher = turnValueToRegExp(value);
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[${key}]`);
                }
            }
        }
        for (const [key, value] of entries){
            if (Array.isArray(value)) {
                const matcher = turnValueToRegExp(value.join("/"));
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[...${key}]`);
                }
            }
        }
        return result;
    } catch (e) {
        return pathname;
    }
}
function turnValueToRegExp(value) {
    return new RegExp(`/${escapeRegExp(value)}(?=[/?#]|$)`);
}
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function getScriptSrc(props) {
    if (props.scriptSrc) {
        return props.scriptSrc;
    }
    if (isDevelopment()) {
        return "https://va.vercel-scripts.com/v1/script.debug.js";
    }
    if (props.basePath) {
        return `${props.basePath}/insights/script.js`;
    }
    return "/_vercel/insights/script.js";
}
// src/generic.ts
function inject(props = {
    debug: true
}) {
    var _a;
    if (!isBrowser()) return;
    setMode(props.mode);
    initQueue();
    if (props.beforeSend) {
        (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
    }
    const src = getScriptSrc(props);
    if (document.head.querySelector(`script[src*="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.dataset.sdkn = name + (props.framework ? `/${props.framework}` : "");
    script.dataset.sdkv = version;
    if (props.disableAutoTrack) {
        script.dataset.disableAutoTrack = "1";
    }
    if (props.endpoint) {
        script.dataset.endpoint = props.endpoint;
    } else if (props.basePath) {
        script.dataset.endpoint = `${props.basePath}/insights`;
    }
    if (props.dsn) {
        script.dataset.dsn = props.dsn;
    }
    script.onerror = ()=>{
        const errorMessage = isDevelopment() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
        console.log(`[Vercel Web Analytics] Failed to load script from ${src}. ${errorMessage}`);
    };
    if (isDevelopment() && props.debug === false) {
        script.dataset.debug = "false";
    }
    document.head.appendChild(script);
}
function pageview({ route, path }) {
    var _a;
    (_a = window.va) == null ? void 0 : _a.call(window, "pageview", {
        route,
        path
    });
}
// src/react/utils.ts
function getBasePath() {
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/react/index.tsx
function Analytics(props) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            var _a;
            if (props.beforeSend) {
                (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
            }
        }
    }["Analytics.useEffect"], [
        props.beforeSend
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            inject({
                framework: props.framework || "react",
                basePath: props.basePath ?? getBasePath(),
                ...props.route !== void 0 && {
                    disableAutoTrack: true
                },
                ...props
            });
        }
    }["Analytics.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            if (props.route && props.path) {
                pageview({
                    route: props.route,
                    path: props.path
                });
            }
        }
    }["Analytics.useEffect"], [
        props.route,
        props.path
    ]);
    return null;
}
;
var useRoute = ()=>{
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    if (!params) {
        return {
            route: null,
            path
        };
    }
    const finalParams = Object.keys(params).length ? params : Object.fromEntries(searchParams.entries());
    return {
        route: computeRoute(path, finalParams),
        path
    };
};
function getBasePath2() {
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/nextjs/index.tsx
function AnalyticsComponent(props) {
    const { route, path } = useRoute();
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Analytics, {
        path,
        route,
        ...props,
        basePath: getBasePath2(),
        framework: "next"
    });
}
function Analytics2(props) {
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null
    }, /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(AnalyticsComponent, {
        ...props
    }));
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createStore",
    ()=>createStore
]);
const createStoreImpl = (createState)=>{
    let state;
    const listeners = /* @__PURE__ */ new Set();
    const setState = (partial, replace)=>{
        const nextState = typeof partial === "function" ? partial(state) : partial;
        if (!Object.is(nextState, state)) {
            const previousState = state;
            state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
            listeners.forEach((listener)=>listener(state, previousState));
        }
    };
    const getState = ()=>state;
    const getInitialState = ()=>initialState;
    const subscribe = (listener)=>{
        listeners.add(listener);
        return ()=>listeners.delete(listener);
    };
    const api = {
        setState,
        getState,
        getInitialState,
        subscribe
    };
    const initialState = state = createState(setState, getState, api);
    return api;
};
const createStore = (createState)=>createState ? createStoreImpl(createState) : createStoreImpl;
;
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "create",
    ()=>create,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)");
;
;
const identity = (arg)=>arg;
function useStore(api, selector = identity) {
    const slice = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(api.subscribe, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getState())
    }["useStore.useSyncExternalStore[slice]"], [
        api,
        selector
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getInitialState())
    }["useStore.useSyncExternalStore[slice]"], [
        api,
        selector
    ]));
    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useDebugValue(slice);
    return slice;
}
const createImpl = (createState)=>{
    const api = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStore"])(createState);
    const useBoundStore = (selector)=>useStore(api, selector);
    Object.assign(useBoundStore, api);
    return useBoundStore;
};
const create = (createState)=>createState ? createImpl(createState) : createImpl;
;
}),
]);

//# sourceMappingURL=Downloads_ITSys_TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d_b418654e._.js.map