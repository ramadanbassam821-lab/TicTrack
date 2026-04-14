(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ITSys/ITSystem/lib/fireworks-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFireworksStore",
    ()=>useFireworksStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
;
const useFireworksStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        isActive: false,
        trigger: (duration = 5000)=>{
            set({
                isActive: true
            });
            setTimeout(()=>{
                set({
                    isActive: false
                });
            }, duration);
        },
        stop: ()=>set({
                isActive: false
            })
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/ITSystem/components/ui/fireworks.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Fireworks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/lib/fireworks-store.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Fireworks() {
    _s();
    const canvasContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFireworksStore"])({
        "Fireworks.useFireworksStore[isActive]": (state)=>state.isActive
    }["Fireworks.useFireworksStore[isActive]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Fireworks.useEffect": ()=>{
            if (("TURBOPACK compile-time value", "object") === 'undefined' || !isActive) return;
            const IS_MOBILE = window.innerWidth <= 640;
            const IS_DESKTOP = window.innerWidth > 800;
            const IS_HIGH_END_DEVICE = ({
                "Fireworks.useEffect.IS_HIGH_END_DEVICE": ()=>{
                    if (typeof navigator === 'undefined') return true;
                    const hwConcurrency = navigator.hardwareConcurrency;
                    if (!hwConcurrency) return false;
                    const minCount = window.innerWidth <= 1024 ? 4 : 8;
                    return hwConcurrency >= minCount;
                }
            })["Fireworks.useEffect.IS_HIGH_END_DEVICE"]();
            const MAX_WIDTH = 7680;
            const MAX_HEIGHT = 4320;
            const GRAVITY = 0.9;
            let simSpeed = 1;
            const COLOR = {
                Red: '#ff0043',
                Green: '#14fc56',
                Blue: '#1e7fff',
                Purple: '#e60aff',
                Gold: '#ffbf36',
                White: '#ffffff'
            };
            const INVISIBLE = '_INVISIBLE_';
            const PI_2 = Math.PI * 2;
            const PI_HALF = Math.PI * 0.5;
            class Stage {
                canvas;
                ctx;
                width = 0;
                height = 0;
                dpr = 1;
                constructor(canvas){
                    this.canvas = canvas;
                    this.ctx = canvas.getContext('2d');
                    this.resize(window.innerWidth, window.innerHeight);
                }
                resize(w, h) {
                    this.width = w;
                    this.height = h;
                    this.dpr = window.devicePixelRatio || 1;
                    this.canvas.width = this.width * this.dpr;
                    this.canvas.height = this.height * this.dpr;
                    this.canvas.style.width = this.width + 'px';
                    this.canvas.style.height = this.height + 'px';
                    this.ctx.scale(this.dpr, this.dpr);
                }
            }
            let width = window.innerWidth;
            let height = window.innerHeight;
            let stageW = width;
            let stageH = height;
            const trailsCanvas = document.createElement('canvas');
            const mainCanvas = document.createElement('canvas');
            if (canvasContainerRef.current) {
                canvasContainerRef.current.innerHTML = '';
                canvasContainerRef.current.appendChild(trailsCanvas);
                canvasContainerRef.current.appendChild(mainCanvas);
            }
            const setCanvasStyle = {
                "Fireworks.useEffect.setCanvasStyle": (c)=>{
                    c.style.position = 'absolute';
                    c.style.left = '0';
                    c.style.top = '0';
                    c.style.width = '100%';
                    c.style.height = '100%';
                }
            }["Fireworks.useEffect.setCanvasStyle"];
            setCanvasStyle(trailsCanvas);
            setCanvasStyle(mainCanvas);
            const trailsStage = new Stage(trailsCanvas);
            const mainStage = new Stage(mainCanvas);
            const crysanthemumShell = {
                "Fireworks.useEffect.crysanthemumShell": (size = 1)=>{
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
                    }) : null;
                    const streamers = !pistil && color !== COLOR.White && Math.random() < 0.42;
                    let starDensity = glitter ? 1.1 : 1.25;
                    return {
                        shellSize: size,
                        spreadSize: 300 + size * 100,
                        starLife: 900 + size * 200,
                        starDensity,
                        color,
                        secondColor,
                        glitter: glitter ? 'light' : '',
                        glitterColor: whiteOrGold(),
                        pistil,
                        pistilColor,
                        streamers
                    };
                }
            }["Fireworks.useEffect.crysanthemumShell"];
            const palmShell = {
                "Fireworks.useEffect.palmShell": (size = 1)=>{
                    const color = randomColor();
                    const thick = Math.random() < 0.5;
                    return {
                        shellSize: size,
                        color,
                        spreadSize: 250 + size * 75,
                        starDensity: thick ? 0.15 : 0.4,
                        starLife: 1800 + size * 200,
                        glitter: thick ? 'thick' : 'heavy'
                    };
                }
            }["Fireworks.useEffect.palmShell"];
            const ringShell = {
                "Fireworks.useEffect.ringShell": (size = 1)=>{
                    const color = randomColor();
                    const pistil = Math.random() < 0.75;
                    return {
                        shellSize: size,
                        ring: true,
                        color,
                        spreadSize: 300 + size * 100,
                        starLife: 900 + size * 200,
                        starCount: 2.2 * PI_2 * (size + 1),
                        pistil,
                        pistilColor: makePistilColor(color),
                        glitter: !pistil ? 'light' : '',
                        glitterColor: color === COLOR.Gold ? COLOR.Gold : COLOR.White,
                        streamers: Math.random() < 0.3
                    };
                }
            }["Fireworks.useEffect.ringShell"];
            const shellTypes = {
                'Crysanthemum': crysanthemumShell,
                'Palm': palmShell,
                'Ring': ringShell
            };
            function randomColorSimple() {
                return Object.values(COLOR)[Math.floor(Math.random() * Object.keys(COLOR).length)];
            }
            let lastColor;
            function randomColor(options) {
                const notSame = options && options.notSame;
                const notColor = options && options.notColor;
                const limitWhite = options && options.limitWhite;
                let color = randomColorSimple();
                if (limitWhite && color === COLOR.White && Math.random() < 0.6) {
                    color = randomColorSimple();
                }
                if (notSame) {
                    while(color === lastColor){
                        color = randomColorSimple();
                    }
                } else if (notColor) {
                    while(color === notColor){
                        color = randomColorSimple();
                    }
                }
                lastColor = color;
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
                starLife;
                starLifeVariation;
                color;
                glitterColor;
                starCount;
                starDensity;
                glitter;
                pistil;
                pistilColor;
                streamers;
                crossette;
                floral;
                crackle;
                fallingLeaves;
                horsetail;
                ring;
                secondColor;
                strobe;
                strobeColor;
                comet;
                constructor(options){
                    Object.assign(this, options);
                    this.starLifeVariation = options.starLifeVariation || 0.125;
                    this.color = options.color || randomColor();
                    this.glitterColor = options.glitterColor || this.color;
                    if (!this.starCount) {
                        const density = options.starDensity || 1;
                        const scaledSize = this.spreadSize / 54;
                        this.starCount = Math.max(6, scaledSize * scaledSize * density);
                    }
                }
                launch(position, launchHeight) {
                    const hpad = 60;
                    const vpad = 50;
                    const minHeightPercent = 0.45;
                    const minHeight = height - height * minHeightPercent;
                    const launchX = position * (width - hpad * 2) + hpad;
                    const launchY = height;
                    const burstY = minHeight - launchHeight * (minHeight - vpad);
                    const launchDistance = launchY - burstY;
                    const launchVelocity = Math.pow(launchDistance * 0.04, 0.64);
                    const comet = Star.add(launchX, launchY, typeof this.color === 'string' && this.color !== 'random' ? this.color : COLOR.White, Math.PI, launchVelocity * (this.horsetail ? 1.2 : 1), launchVelocity * (this.horsetail ? 100 : 400));
                    comet.heavy = true;
                    comet.spinRadius = Math.random() * 0.53 + 0.32;
                    comet.sparkFreq = 8;
                    comet.sparkLife = 320;
                    comet.sparkLifeVariation = 3;
                    comet.onDeath = ({
                        "Fireworks.useEffect": (c)=>this.burst(c.x, c.y)
                    })["Fireworks.useEffect"];
                    this.comet = comet;
                }
                burst(x, y) {
                    const speed = this.spreadSize / 96;
                    let color, onDeath, sparkFreq = 0, sparkSpeed = 0, sparkLife = 0, sparkLifeVariation = 0.25;
                    if (this.glitter === 'light') {
                        sparkFreq = 400;
                        sparkSpeed = 0.3;
                        sparkLife = 300;
                        sparkLifeVariation = 2;
                    } else if (this.glitter === 'medium') {
                        sparkFreq = 200;
                        sparkSpeed = 0.44;
                        sparkLife = 700;
                        sparkLifeVariation = 2;
                    } else if (this.glitter === 'heavy') {
                        sparkFreq = 80;
                        sparkSpeed = 0.8;
                        sparkLife = 1400;
                        sparkLifeVariation = 2;
                    } else if (this.glitter === 'thick') {
                        sparkFreq = 16;
                        sparkSpeed = 1.65;
                        sparkLife = 1400;
                        sparkLifeVariation = 3;
                    }
                    const starFactory = {
                        "Fireworks.useEffect.starFactory": (angle, speedMult)=>{
                            const standardInitialSpeed = this.spreadSize / 1800;
                            const star = Star.add(x, y, color || randomColor(), angle, speedMult * speed, this.starLife + Math.random() * this.starLife * this.starLifeVariation, this.horsetail ? this.comet && this.comet.speedX : 0, this.horsetail ? this.comet && this.comet.speedY : -standardInitialSpeed);
                            if (this.secondColor) {
                                star.transitionTime = this.starLife * (Math.random() * 0.05 + 0.32);
                                star.secondColor = this.secondColor;
                            }
                            if (this.glitter) {
                                star.sparkFreq = sparkFreq;
                                star.sparkSpeed = sparkSpeed;
                                star.sparkLife = sparkLife;
                                star.sparkLifeVariation = sparkLifeVariation;
                                star.sparkColor = this.glitterColor;
                                star.sparkTimer = Math.random() * star.sparkFreq;
                            }
                        }
                    }["Fireworks.useEffect.starFactory"];
                    if (typeof this.color === 'string') {
                        if (this.color === 'random') color = randomColor();
                        else color = this.color;
                        if (this.ring) {
                            const ringStartAngle = Math.random() * Math.PI;
                            const ringSquash = Math.pow(Math.random(), 2) * 0.85 + 0.15;
                            createParticleArc(0, PI_2, this.starCount, 0, {
                                "Fireworks.useEffect": (angle)=>{
                                    const initSpeedX = Math.sin(angle) * speed * ringSquash;
                                    const initSpeedY = Math.cos(angle) * speed;
                                    const newSpeed = Math.sqrt(initSpeedX * initSpeedX + initSpeedY * initSpeedY);
                                    const newAngle = Math.atan2(initSpeedY, initSpeedX) + Math.PI / 2 + ringStartAngle;
                                    const star = Star.add(x, y, color, newAngle, newSpeed, this.starLife + Math.random() * this.starLife * this.starLifeVariation);
                                    if (this.glitter) {
                                        star.sparkFreq = sparkFreq;
                                        star.sparkSpeed = sparkSpeed;
                                        star.sparkLife = sparkLife;
                                        star.sparkLifeVariation = sparkLifeVariation;
                                        star.sparkColor = this.glitterColor;
                                        star.sparkTimer = Math.random() * star.sparkFreq;
                                    }
                                }
                            }["Fireworks.useEffect"]);
                        } else {
                            createBurst(this.starCount, starFactory);
                        }
                    } else if (Array.isArray(this.color)) {
                        if (Math.random() < 0.5) {
                            const start = Math.random() * Math.PI;
                            const start2 = start + Math.PI;
                            const arc = Math.PI;
                            color = this.color[0];
                            createBurst(this.starCount, starFactory, start, arc);
                            color = this.color[1];
                            createBurst(this.starCount, starFactory, start2, arc);
                        } else {
                            color = this.color[0];
                            createBurst(this.starCount / 2, starFactory);
                            color = this.color[1];
                            createBurst(this.starCount / 2, starFactory);
                        }
                    }
                }
            }
            const Star = {
                drawWidth: 3,
                airDrag: 0.98,
                airDragHeavy: 0.992,
                active: {},
                _pool: [],
                _new () {
                    return {};
                },
                add (x, y, color, angle, speed, life, speedOffX, speedOffY) {
                    const instance = this._pool.pop() || this._new();
                    instance.visible = true;
                    instance.heavy = false;
                    instance.x = x;
                    instance.y = y;
                    instance.prevX = x;
                    instance.prevY = y;
                    instance.color = color;
                    instance.speedX = Math.sin(angle) * speed + (speedOffX || 0);
                    instance.speedY = Math.cos(angle) * speed + (speedOffY || 0);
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
                    if (!this.active[color]) this.active[color] = [];
                    this.active[color].push(instance);
                    return instance;
                },
                returnInstance (instance) {
                    instance.onDeath && instance.onDeath(instance);
                    instance.onDeath = null;
                    instance.secondColor = null;
                    instance.transitionTime = 0;
                    instance.colorChanged = false;
                    this._pool.push(instance);
                }
            };
            const Spark = {
                drawWidth: 0,
                airDrag: 0.9,
                active: {},
                _pool: [],
                _new () {
                    return {};
                },
                add (x, y, color, angle, speed, life) {
                    const instance = this._pool.pop() || this._new();
                    instance.x = x;
                    instance.y = y;
                    instance.prevX = x;
                    instance.prevY = y;
                    instance.color = color;
                    instance.speedX = Math.sin(angle) * speed;
                    instance.speedY = Math.cos(angle) * speed;
                    instance.life = life;
                    if (!this.active[color]) this.active[color] = [];
                    this.active[color].push(instance);
                    return instance;
                },
                returnInstance (instance) {
                    this._pool.push(instance);
                }
            };
            function createParticleArc(start, arcLength, count, randomness, particleFactory) {
                const angleDelta = arcLength / count;
                const end = start + arcLength - angleDelta * 0.5;
                if (end > start) {
                    for(let angle = start; angle < end; angle += angleDelta){
                        particleFactory(angle + Math.random() * angleDelta * randomness);
                    }
                } else {
                    for(let angle = start; angle > end; angle += angleDelta){
                        particleFactory(angle + Math.random() * angleDelta * randomness);
                    }
                }
            }
            function createBurst(count, particleFactory, startAngle = 0, arcLength = PI_2) {
                const R = 0.5 * Math.sqrt(count / Math.PI);
                const C = 2 * R * Math.PI;
                const C_HALF = C / 2;
                for(let i = 0; i <= C_HALF; i++){
                    const ringAngle = i / C_HALF * PI_HALF;
                    const ringSize = Math.cos(ringAngle);
                    const partsPerFullRing = C * ringSize;
                    const partsPerArc = partsPerFullRing * (arcLength / PI_2);
                    const angleInc = PI_2 / partsPerFullRing;
                    const angleOffset = Math.random() * angleInc + startAngle;
                    const maxRandomAngleOffset = angleInc * 0.33;
                    for(let i = 0; i < partsPerArc; i++){
                        const randomAngleOffset = Math.random() * maxRandomAngleOffset;
                        let angle = angleInc * i + angleOffset + randomAngleOffset;
                        particleFactory(angle, ringSize);
                    }
                }
            }
            let currentFrame = 0;
            let lastTime = 0;
            function update(time) {
                if (!lastTime) lastTime = time;
                const dt = time - lastTime;
                lastTime = time;
                const width = stageW;
                const height = stageH;
                const speed = simSpeed * dt / 16.66;
                const timeStep = dt;
                currentFrame++;
                const starDrag = 1 - (1 - Star.airDrag) * speed;
                const starDragHeavy = 1 - (1 - Star.airDragHeavy) * speed;
                const sparkDrag = 1 - (1 - Spark.airDrag) * speed;
                const gAcc = timeStep / 1000 * GRAVITY;
                Object.keys(Star.active).forEach({
                    "Fireworks.useEffect.update": (color)=>{
                        const stars = Star.active[color];
                        for(let i = stars.length - 1; i >= 0; i--){
                            const star = stars[i];
                            if (star.updateFrame === currentFrame) continue;
                            star.updateFrame = currentFrame;
                            star.life -= timeStep;
                            if (star.life <= 0) {
                                stars.splice(i, 1);
                                Star.returnInstance(star);
                            } else {
                                const burnRate = Math.pow(star.life / star.fullLife, 0.5);
                                const burnRateInverse = 1 - burnRate;
                                star.prevX = star.x;
                                star.prevY = star.y;
                                star.x += star.speedX * speed;
                                star.y += star.speedY * speed;
                                if (!star.heavy) {
                                    star.speedX *= starDrag;
                                    star.speedY *= starDrag;
                                } else {
                                    star.speedX *= starDragHeavy;
                                    star.speedY *= starDragHeavy;
                                }
                                star.speedY += gAcc;
                                if (star.sparkFreq) {
                                    star.sparkTimer -= timeStep;
                                    while(star.sparkTimer < 0){
                                        star.sparkTimer += star.sparkFreq * 0.75 + star.sparkFreq * burnRateInverse * 4;
                                        Spark.add(star.x, star.y, star.sparkColor, Math.random() * PI_2, Math.random() * star.sparkSpeed * burnRate, star.sparkLife * 0.8 + Math.random() * star.sparkLifeVariation * star.sparkLife);
                                    }
                                }
                            }
                        }
                    }
                }["Fireworks.useEffect.update"]);
                Object.keys(Spark.active).forEach({
                    "Fireworks.useEffect.update": (color)=>{
                        const sparks = Spark.active[color];
                        for(let i = sparks.length - 1; i >= 0; i--){
                            const spark = sparks[i];
                            spark.life -= timeStep;
                            if (spark.life <= 0) {
                                sparks.splice(i, 1);
                                Spark.returnInstance(spark);
                            } else {
                                spark.prevX = spark.x;
                                spark.prevY = spark.y;
                                spark.x += spark.speedX * speed;
                                spark.y += spark.speedY * speed;
                                spark.speedX *= sparkDrag;
                                spark.speedY *= sparkDrag;
                                spark.speedY += gAcc;
                            }
                        }
                    }
                }["Fireworks.useEffect.update"]);
                render(speed);
                requestAnimationFrame(update);
            }
            function render(speed) {
                const { dpr } = mainStage;
                const width = stageW;
                const height = stageH;
                const trailsCtx = trailsStage.ctx;
                const mainCtx = mainStage.ctx;
                trailsCtx.scale(dpr, dpr);
                mainCtx.scale(dpr, dpr);
                trailsCtx.globalCompositeOperation = 'source-over';
                trailsCtx.fillStyle = `rgba(0, 0, 0, ${0.175 * speed})`;
                trailsCtx.fillRect(0, 0, width, height);
                mainCtx.clearRect(0, 0, width, height);
                trailsCtx.globalCompositeOperation = 'lighten';
                trailsCtx.lineWidth = Star.drawWidth;
                trailsCtx.lineCap = 'round';
                mainCtx.strokeStyle = '#fff';
                mainCtx.lineWidth = 1;
                mainCtx.beginPath();
                Object.keys(Star.active).forEach({
                    "Fireworks.useEffect.render": (color)=>{
                        const stars = Star.active[color];
                        trailsCtx.strokeStyle = color;
                        trailsCtx.beginPath();
                        stars.forEach({
                            "Fireworks.useEffect.render": (star)=>{
                                if (star.visible) {
                                    trailsCtx.moveTo(star.x, star.y);
                                    trailsCtx.lineTo(star.prevX, star.prevY);
                                    mainCtx.moveTo(star.x, star.y);
                                    mainCtx.lineTo(star.x - star.speedX * 1.6, star.y - star.speedY * 1.6);
                                }
                            }
                        }["Fireworks.useEffect.render"]);
                        trailsCtx.stroke();
                    }
                }["Fireworks.useEffect.render"]);
                mainCtx.stroke();
                trailsCtx.lineWidth = Spark.drawWidth;
                trailsCtx.lineCap = 'butt';
                Object.keys(Spark.active).forEach({
                    "Fireworks.useEffect.render": (color)=>{
                        const sparks = Spark.active[color];
                        trailsCtx.strokeStyle = color;
                        trailsCtx.beginPath();
                        sparks.forEach({
                            "Fireworks.useEffect.render": (spark)=>{
                                trailsCtx.moveTo(spark.x, spark.y);
                                trailsCtx.lineTo(spark.prevX, spark.prevY);
                            }
                        }["Fireworks.useEffect.render"]);
                        trailsCtx.stroke();
                    }
                }["Fireworks.useEffect.render"]);
                trailsCtx.setTransform(1, 0, 0, 1, 0, 0);
                mainCtx.setTransform(1, 0, 0, 1, 0, 0);
            }
            function launchShell(x, y) {
                const shell = new Shell(crysanthemumShell(1.2));
                shell.launch(x, y);
            }
            let sequenceStep = 0;
            let autoLaunchTimer;
            function startConvergingSequence() {
                const runSequence = {
                    "Fireworks.useEffect.startConvergingSequence.runSequence": ()=>{
                        if (sequenceStep === 0) {
                            launchShell(0, 0.5);
                            launchShell(1, 0.5);
                            autoLaunchTimer = setTimeout(runSequence, 800);
                        } else if (sequenceStep === 1) {
                            launchShell(0.25, 0.6);
                            launchShell(0.75, 0.6);
                            autoLaunchTimer = setTimeout(runSequence, 800);
                        } else if (sequenceStep === 2) {
                            launchShell(0.4, 0.7);
                            launchShell(0.6, 0.7);
                            autoLaunchTimer = setTimeout(runSequence, 800);
                        } else if (sequenceStep === 3) {
                            const shell = new Shell(crysanthemumShell(2));
                            shell.launch(0.5, 0.9);
                            autoLaunchTimer = setTimeout(runSequence, 1500);
                        }
                        sequenceStep = (sequenceStep + 1) % 4;
                    }
                }["Fireworks.useEffect.startConvergingSequence.runSequence"];
                runSequence();
            }
            requestAnimationFrame(update);
            startConvergingSequence();
            const handleResize = {
                "Fireworks.useEffect.handleResize": ()=>{
                    width = window.innerWidth;
                    height = window.innerHeight;
                    stageW = width;
                    stageH = height;
                    trailsStage.resize(width, height);
                    mainStage.resize(width, height);
                }
            }["Fireworks.useEffect.handleResize"];
            window.addEventListener('resize', handleResize);
            return ({
                "Fireworks.useEffect": ()=>{
                    window.removeEventListener('resize', handleResize);
                    if (autoLaunchTimer) clearTimeout(autoLaunchTimer);
                }
            })["Fireworks.useEffect"];
        }
    }["Fireworks.useEffect"], [
        isActive
    ]);
    if (!isActive) return null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: canvasContainerRef,
        className: "fixed inset-0 pointer-events-none z-[100]",
        style: {
            mixBlendMode: 'screen'
        }
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/ITSystem/components/ui/fireworks.tsx",
        lineNumber: 682,
        columnNumber: 9
    }, this), document.body);
}
_s(Fireworks, "kRQ5vBPmbaYOfj9EIwo/2i0R2H0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFireworksStore"]
    ];
});
_c = Fireworks;
var _c;
__turbopack_context__.k.register(_c, "Fireworks");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/ITSystem/components/theme-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
'use client';
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/ITSystem/components/theme-provider.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_c = ThemeProvider;
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_ITSys_ITSystem_bbfa21bf._.js.map