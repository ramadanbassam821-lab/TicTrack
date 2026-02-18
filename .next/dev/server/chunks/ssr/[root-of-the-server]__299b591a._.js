module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/fireworks-store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFireworksStore",
    ()=>useFireworksStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
;
const useFireworksStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set)=>({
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
}),
"[project]/components/ui/fireworks.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Fireworks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fireworks-store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Fireworks() {
    const canvasContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFireworksStore"])((state)=>state.isActive);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const IS_MOBILE = undefined;
        const IS_DESKTOP = undefined;
        const IS_HIGH_END_DEVICE = undefined;
        const MAX_WIDTH = undefined;
        const MAX_HEIGHT = undefined;
        const GRAVITY = undefined;
        let simSpeed;
        const COLOR = undefined;
        const INVISIBLE = undefined;
        const PI_2 = undefined;
        const PI_HALF = undefined;
        let Stage;
        let width;
        let height;
        let stageW;
        let stageH;
        const trailsCanvas = undefined;
        const mainCanvas = undefined;
        const setCanvasStyle = undefined;
        const trailsStage = undefined;
        const mainStage = undefined;
        const crysanthemumShell = undefined;
        const palmShell = undefined;
        const ringShell = undefined;
        const shellTypes = undefined;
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
        let Shell;
        const Star = undefined;
        const Spark = undefined;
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
        let currentFrame;
        let lastTime;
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
            Object.keys(Star.active).forEach((color)=>{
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
            });
            Object.keys(Spark.active).forEach((color)=>{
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
            });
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
            Object.keys(Star.active).forEach((color)=>{
                const stars = Star.active[color];
                trailsCtx.strokeStyle = color;
                trailsCtx.beginPath();
                stars.forEach((star)=>{
                    if (star.visible) {
                        trailsCtx.moveTo(star.x, star.y);
                        trailsCtx.lineTo(star.prevX, star.prevY);
                        mainCtx.moveTo(star.x, star.y);
                        mainCtx.lineTo(star.x - star.speedX * 1.6, star.y - star.speedY * 1.6);
                    }
                });
                trailsCtx.stroke();
            });
            mainCtx.stroke();
            trailsCtx.lineWidth = Spark.drawWidth;
            trailsCtx.lineCap = 'butt';
            Object.keys(Spark.active).forEach((color)=>{
                const sparks = Spark.active[color];
                trailsCtx.strokeStyle = color;
                trailsCtx.beginPath();
                sparks.forEach((spark)=>{
                    trailsCtx.moveTo(spark.x, spark.y);
                    trailsCtx.lineTo(spark.prevX, spark.prevY);
                });
                trailsCtx.stroke();
            });
            trailsCtx.setTransform(1, 0, 0, 1, 0, 0);
            mainCtx.setTransform(1, 0, 0, 1, 0, 0);
        }
        function launchShell(x, y) {
            const shell = new Shell(crysanthemumShell(1.2));
            shell.launch(x, y);
        }
        let sequenceStep;
        let autoLaunchTimer;
        function startConvergingSequence() {
            const runSequence = ()=>{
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
            };
            runSequence();
        }
        const handleResize = undefined;
    }, [
        isActive
    ]);
    if (!isActive) return null;
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
}),
"[project]/components/theme-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "UserThemeProvider",
    ()=>UserThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme-provider.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
function UserThemeProvider({ children, ...props }) {
    const [storageKey, setStorageKey] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"]('theme:guest');
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const currentUser = localStorage.getItem('currentUser');
        setStorageKey(currentUser ? `theme:${currentUser}` : 'theme:guest');
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        storageKey: storageKey,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme-provider.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__299b591a._.js.map