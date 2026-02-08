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
"[project]/Downloads/ITSys/ITSystem/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ITSys/ITSystem/node_modules/@vercel/analytics/dist/next/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Analytics",
    ()=>Analytics2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// src/nextjs/index.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// src/nextjs/utils.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/navigation.js [app-client] (ecmascript)");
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
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/react/index.tsx
function Analytics(props) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            var _a;
            if (props.beforeSend) {
                (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
            }
        }
    }["Analytics.useEffect"], [
        props.beforeSend
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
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
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/nextjs/index.tsx
function AnalyticsComponent(props) {
    const { route, path } = useRoute();
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Analytics, {
        path,
        route,
        ...props,
        basePath: getBasePath2(),
        framework: "next"
    });
}
function Analytics2(props) {
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null
    }, /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(AnalyticsComponent, {
        ...props
    }));
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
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
    var React = __turbopack_context__.r("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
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
"[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/Downloads/ITSys/ITSystem/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/Downloads/ITSys/ITSystem/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "create",
    ()=>create,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/zustand/esm/vanilla.mjs [app-client] (ecmascript)");
;
;
const identity = (arg)=>arg;
function useStore(api, selector = identity) {
    const slice = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(api.subscribe, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getState())
    }["useStore.useSyncExternalStore[slice]"], [
        api,
        selector
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useStore.useSyncExternalStore[slice]": ()=>selector(api.getInitialState())
    }["useStore.useSyncExternalStore[slice]"], [
        api,
        selector
    ]));
    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useDebugValue(slice);
    return slice;
}
const createImpl = (createState)=>{
    const api = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$zustand$2f$esm$2f$vanilla$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createStore"])(createState);
    const useBoundStore = (selector)=>useStore(api, selector);
    Object.assign(useBoundStore, api);
    return useBoundStore;
};
const create = (createState)=>createState ? createImpl(createState) : createImpl;
;
}),
"[project]/Downloads/ITSys/ITSystem/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>J,
    "useTheme",
    ()=>z
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/ITSystem/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
var M = (e, i, s, u, m, a, l, h)=>{
    let d = document.documentElement, w = [
        "light",
        "dark"
    ];
    function p(n) {
        (Array.isArray(e) ? e : [
            e
        ]).forEach((y)=>{
            let k = y === "class", S = k && a ? m.map((f)=>a[f] || f) : m;
            k ? (d.classList.remove(...S), d.classList.add(a && a[n] ? a[n] : n)) : d.setAttribute(y, n);
        }), R(n);
    }
    function R(n) {
        h && w.includes(n) && (d.style.colorScheme = n);
    }
    function c() {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    if (u) p(u);
    else try {
        let n = localStorage.getItem(i) || s, y = l && n === "system" ? c() : n;
        p(y);
    } catch (n) {}
};
var b = [
    "light",
    "dark"
], I = "(prefers-color-scheme: dark)", O = typeof window == "undefined", x = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](void 0), U = {
    setTheme: (e)=>{},
    themes: []
}, z = ()=>{
    var e;
    return (e = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](x)) != null ? e : U;
}, J = (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](x) ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], null, e.children) : __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](V, {
        ...e
    }), N = [
    "light",
    "dark"
], V = ({ forcedTheme: e, disableTransitionOnChange: i = !1, enableSystem: s = !0, enableColorScheme: u = !0, storageKey: m = "theme", themes: a = N, defaultTheme: l = s ? "system" : "light", attribute: h = "data-theme", value: d, children: w, nonce: p, scriptProps: R })=>{
    let [c, n] = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "V.useState": ()=>H(m, l)
    }["V.useState"]), [T, y] = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "V.useState": ()=>c === "system" ? E() : c
    }["V.useState"]), k = d ? Object.values(d) : a, S = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[S]": (o)=>{
            let r = o;
            if (!r) return;
            o === "system" && s && (r = E());
            let v = d ? d[r] : r, C = i ? W(p) : null, P = document.documentElement, L = {
                "V.useCallback[S].L": (g)=>{
                    g === "class" ? (P.classList.remove(...k), v && P.classList.add(v)) : g.startsWith("data-") && (v ? P.setAttribute(g, v) : P.removeAttribute(g));
                }
            }["V.useCallback[S].L"];
            if (Array.isArray(h) ? h.forEach(L) : L(h), u) {
                let g = b.includes(l) ? l : null, D = b.includes(r) ? r : g;
                P.style.colorScheme = D;
            }
            C == null || C();
        }
    }["V.useCallback[S]"], [
        p
    ]), f = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[f]": (o)=>{
            let r = typeof o == "function" ? o(c) : o;
            n(r);
            try {
                localStorage.setItem(m, r);
            } catch (v) {}
        }
    }["V.useCallback[f]"], [
        c
    ]), A = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "V.useCallback[A]": (o)=>{
            let r = E(o);
            y(r), c === "system" && s && !e && S("system");
        }
    }["V.useCallback[A]"], [
        c,
        e
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            let o = window.matchMedia(I);
            return o.addListener(A), A(o), ({
                "V.useEffect": ()=>o.removeListener(A)
            })["V.useEffect"];
        }
    }["V.useEffect"], [
        A
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            let o = {
                "V.useEffect.o": (r)=>{
                    r.key === m && (r.newValue ? n(r.newValue) : f(l));
                }
            }["V.useEffect.o"];
            return window.addEventListener("storage", o), ({
                "V.useEffect": ()=>window.removeEventListener("storage", o)
            })["V.useEffect"];
        }
    }["V.useEffect"], [
        f
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "V.useEffect": ()=>{
            S(e != null ? e : c);
        }
    }["V.useEffect"], [
        e,
        c
    ]);
    let Q = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "V.useMemo[Q]": ()=>({
                theme: c,
                setTheme: f,
                forcedTheme: e,
                resolvedTheme: c === "system" ? T : c,
                themes: s ? [
                    ...a,
                    "system"
                ] : a,
                systemTheme: s ? T : void 0
            })
    }["V.useMemo[Q]"], [
        c,
        f,
        e,
        T,
        s,
        a
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](x.Provider, {
        value: Q
    }, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](_, {
        forcedTheme: e,
        storageKey: m,
        attribute: h,
        enableSystem: s,
        enableColorScheme: u,
        defaultTheme: l,
        value: d,
        themes: a,
        nonce: p,
        scriptProps: R
    }), w);
}, _ = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"](({ forcedTheme: e, storageKey: i, attribute: s, enableSystem: u, enableColorScheme: m, defaultTheme: a, value: l, themes: h, nonce: d, scriptProps: w })=>{
    let p = JSON.stringify([
        s,
        i,
        a,
        e,
        h,
        l,
        u,
        m
    ]).slice(1, -1);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$ITSystem$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"]("script", {
        ...w,
        suppressHydrationWarning: !0,
        nonce: typeof window == "undefined" ? d : "",
        dangerouslySetInnerHTML: {
            __html: `(${M.toString()})(${p})`
        }
    });
}), H = (e, i)=>{
    if (O) return;
    let s;
    try {
        s = localStorage.getItem(e) || void 0;
    } catch (u) {}
    return s || i;
}, W = (e)=>{
    let i = document.createElement("style");
    return e && i.setAttribute("nonce", e), i.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(i), ()=>{
        window.getComputedStyle(document.body), setTimeout(()=>{
            document.head.removeChild(i);
        }, 1);
    };
}, E = (e)=>(e || (e = window.matchMedia(I)), e.matches ? "dark" : "light");
;
}),
]);

//# sourceMappingURL=Downloads_ITSys_ITSystem_f234b762._.js.map