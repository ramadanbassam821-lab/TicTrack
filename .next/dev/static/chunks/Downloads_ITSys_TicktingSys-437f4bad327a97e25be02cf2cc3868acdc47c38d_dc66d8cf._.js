(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tabs",
    ()=>Tabs,
    "TabsContent",
    ()=>TabsContent,
    "TabsList",
    ()=>TabsList,
    "TabsTrigger",
    ()=>TabsTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@radix-ui/react-tabs/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
function Tabs({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "tabs",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex flex-col gap-2', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = Tabs;
function TabsList({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["List"], {
        "data-slot": "tabs-list",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c1 = TabsList;
function TabsTrigger({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "tabs-trigger",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c2 = TabsTrigger;
function TabsContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
        "data-slot": "tabs-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex-1 outline-none', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c3 = TabsContent;
;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Tabs");
__turbopack_context__.k.register(_c1, "TabsList");
__turbopack_context__.k.register(_c2, "TabsTrigger");
__turbopack_context__.k.register(_c3, "TabsContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c2 = CardTitle;
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c3 = CardDescription;
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c4 = CardAction;
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_c5 = CardContent;
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
_c6 = CardFooter;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
__turbopack_context__.k.register(_c2, "CardTitle");
__turbopack_context__.k.register(_c3, "CardDescription");
__turbopack_context__.k.register(_c4, "CardAction");
__turbopack_context__.k.register(_c5, "CardContent");
__turbopack_context__.k.register(_c6, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden', {
    variants: {
        variant: {
            default: 'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
            secondary: 'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
            destructive: 'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Badge({ className, variant, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'span';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "badge",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/badge.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_c = Badge;
;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/notification.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "playNotificationSound",
    ()=>playNotificationSound,
    "requestNotificationPermission",
    ()=>requestNotificationPermission,
    "showNotification",
    ()=>showNotification
]);
let hasPermission = false;
// Sync local permission flag when the module loads (client-only).
if (("TURBOPACK compile-time value", "object") !== "undefined" && "Notification" in window && Notification.permission === "granted") {
    hasPermission = true;
}
async function requestNotificationPermission() {
    if (!("Notification" in window)) {
        console.log("Notifications not supported");
        return false;
    }
    if (Notification.permission === "granted") {
        hasPermission = true;
        return true;
    }
    if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission();
        hasPermission = permission === "granted";
        return hasPermission;
    }
    return false;
}
function playNotificationSound() {
    try {
        const audio = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Drop-FSmLRaqnjZtAQAT3HBHH2wK3CenCVz.mp3");
        audio.volume = 0.6;
        audio.play().catch((err)=>console.log("Audio play failed:", err));
    } catch (error) {
        console.log("Audio error:", error);
    }
}
function showNotification(title, body) {
    if (!("Notification" in window)) {
        console.log("Notifications not supported");
        return;
    }
    const permissionGranted = Notification.permission === "granted" || hasPermission;
    if (!permissionGranted) {
        console.log("No notification permission");
        return;
    }
    try {
        hasPermission = true;
        const notification = new Notification(title, {
            body,
            icon: "/favicon.ico",
            badge: "/favicon.ico",
            tag: "ticket-notification",
            requireInteraction: false
        });
        // Play sound
        playNotificationSound();
        // Auto-close after 5 seconds
        setTimeout(()=>notification.close(), 5000);
    } catch (error) {
        console.log("Notification error:", error);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/ticket-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addTag",
    ()=>addTag,
    "createTicket",
    ()=>createTicket,
    "getStudentTickets",
    ()=>getStudentTickets,
    "getTags",
    ()=>getTags,
    "getTicketById",
    ()=>getTicketById,
    "getTickets",
    ()=>getTickets,
    "updateTicket",
    ()=>updateTicket
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$notification$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/notification.ts [app-client] (ecmascript)");
;
let mockTickets = [];
let globalTags = [];
// Use stable timestamps to avoid SSR/CSR hydration mismatches.
const DEFAULT_CREATED_AT = new Date("2024-11-14T00:00:00Z");
const ONE_HOUR_MS = 60 * 60 * 1000;
const DEFAULT_TAGS = [
    "Slow Wi-Fi",
    "Blue Screen",
    "App Crashing",
    "Black Screen",
    "Broken Keyboard",
    "Audio Issues",
    "Overheating",
    "No charging",
    "Virus/Malware",
    "Login Loop"
];
const initializeData = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // Initialize Tickets
    const storedTickets = localStorage.getItem("tickets");
    if (storedTickets) {
        try {
            const parsed = JSON.parse(storedTickets);
            mockTickets = parsed.map((t)=>({
                    ...t,
                    createdAt: new Date(t.createdAt),
                    updatedAt: new Date(t.updatedAt)
                }));
        } catch (e) {
            console.error("Error parsing stored tickets:", e);
        }
    } else {
        // Default mock data only if no localStorage
        mockTickets = [
            {
                id: "TKT-001",
                studentId: "STU-001",
                studentName: "Alex Johnson",
                studentEmail: "alex.johnson@school.edu",
                department: "IS",
                year: "senior",
                classYear: "Senior 1",
                instructorName: "Mr. Smith",
                deviceType: "HP Zbook G3",
                deviceMacAddress: "AA:BB:CC:DD:EE:FF",
                issueDescription: "Laptop won't turn on, screen stays black",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "assigned",
                createdAt: new Date(DEFAULT_CREATED_AT.getTime() - ONE_HOUR_MS),
                updatedAt: new Date("2024-11-13T00:00:00Z"),
                priority: "high",
                isExternal: true
            },
            {
                id: "TKT-002",
                studentId: "STU-002",
                studentName: "Sarah Chen",
                studentEmail: "sarah.chen@school.edu",
                department: "CS",
                year: "wheeler",
                classYear: "Wheeler 2",
                instructorName: "Ms. Johnson",
                deviceType: "Dell Latitude",
                deviceMacAddress: "11:22:33:44:55:66",
                issueDescription: "Wi-Fi not connecting to network",
                issueType: "software",
                issueCategory: "software",
                status: "in-progress",
                createdAt: new Date("2024-11-13T00:00:00Z"),
                updatedAt: new Date("2024-11-14T00:00:00Z"),
                priority: "medium",
                isExternal: false
            }
        ];
        saveTickets();
    }
    mockTickets.sort((a, b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    // Initialize Tags
    const storedTags = localStorage.getItem("globalTags");
    if (storedTags) {
        try {
            globalTags = JSON.parse(storedTags);
        } catch (e) {
            console.error("Error parsing stored tags:", e);
            globalTags = [
                ...DEFAULT_TAGS
            ];
        }
    } else {
        globalTags = [
            ...DEFAULT_TAGS
        ];
        saveTags();
    }
};
const saveTickets = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem("tickets", JSON.stringify(mockTickets));
    }
};
const saveTags = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem("globalTags", JSON.stringify(globalTags));
    }
};
function getTickets() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    initializeData();
    return [
        ...mockTickets
    ];
}
function getTicketById(id) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    initializeData();
    return mockTickets.find((ticket)=>ticket.id === id);
}
function getStudentTickets(studentId) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    initializeData();
    return mockTickets.filter((ticket)=>ticket.studentId === studentId);
}
function updateTicket(id, updates) {
    initializeData();
    const index = mockTickets.findIndex((ticket)=>ticket.id === id);
    if (index === -1) return undefined;
    mockTickets[index] = {
        ...mockTickets[index],
        ...updates,
        updatedAt: new Date()
    };
    saveTickets();
    return mockTickets[index];
}
function createTicket(ticket) {
    initializeData();
    const newTicket = {
        ...ticket,
        id: `TKT-${String(mockTickets.length + 1).padStart(3, "0")}`,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    mockTickets.push(newTicket);
    saveTickets();
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$notification$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["showNotification"])("New Support Ticket", `${newTicket.studentName} submitted a ${newTicket.issueCategory} issue`);
        } catch (e) {
            console.log("Notification error:", e);
        }
    }
    return newTicket;
}
function getTags() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    initializeData();
    return [
        ...globalTags
    ];
}
function addTag(tag) {
    initializeData();
    const trimmed = tag.trim();
    if (trimmed && !globalTags.includes(trimmed)) {
        globalTags = [
            trimmed,
            ...globalTags
        ];
        saveTags();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/it/ticket-icon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TicketIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function TicketIcon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...props,
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9z"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/it/ticket-icon.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 9h6M9 13h6"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/it/ticket-icon.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/it/ticket-icon.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
_c = TicketIcon;
var _c;
__turbopack_context__.k.register(_c, "TicketIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TicketList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/ticket-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/wrench.js [app-client] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/monitor.js [app-client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/calendar.js [app-client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-client] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$it$2f$ticket$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/it/ticket-icon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const statusConfig = {
    open: {
        label: "OPEN / DISPATCHED",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
            className: "w-5 h-5 text-red-600"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 22,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-red-600/30 bg-red-50/50 dark:bg-red-950/20 shadow-[0_10px_30px_rgba(239,68,68,0.1)]",
        textColor: "text-red-700 dark:text-red-400",
        dotColor: "bg-red-600"
    },
    assigned: {
        label: "TECHNICIAN ASSIGNED",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
            className: "w-5 h-5 text-zinc-900 dark:text-white"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 29,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-border bg-card shadow-[0_10px_30px_rgba(0,0,0,0.05)]",
        textColor: "text-zinc-600 dark:text-zinc-400",
        dotColor: "bg-zinc-900 dark:bg-white"
    },
    "in-progress": {
        label: "UNDER REPAIR",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"], {
            className: "w-5 h-5 text-zinc-900 dark:text-white"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 36,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-black/20 bg-zinc-50 dark:bg-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.15)]",
        textColor: "text-zinc-900 dark:text-white",
        dotColor: "bg-zinc-900 dark:bg-white"
    },
    "waiting-external": {
        label: "EXTERNAL LAB",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
            className: "w-5 h-5 text-red-600"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 43,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-red-600/20 bg-red-50/20 dark:bg-red-950/10",
        textColor: "text-red-600 dark:text-red-400",
        dotColor: "bg-red-600"
    },
    resolved: {
        label: "RESOLVED / READY",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
            className: "w-5 h-5 text-green-600"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 50,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-green-600/30 bg-green-50/50 dark:bg-green-950/20 shadow-[0_10px_30px_rgba(34,197,94,0.1)]",
        textColor: "text-green-700 dark:text-green-400",
        dotColor: "bg-green-600"
    },
    closed: {
        label: "ARCHIVED",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
            className: "w-5 h-5 text-zinc-400"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 57,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        className: "border-zinc-200 bg-zinc-50/50 dark:bg-zinc-900/50 opacity-70",
        textColor: "text-zinc-500",
        dotColor: "bg-zinc-400"
    }
};
function TicketList({ onEdit }) {
    _s();
    const [tickets, setTickets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TicketList.useEffect": ()=>{
            const loadTickets = {
                "TicketList.useEffect.loadTickets": ()=>{
                    const sortedTickets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTickets"])().sort({
                        "TicketList.useEffect.loadTickets.sortedTickets": (a, b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                    }["TicketList.useEffect.loadTickets.sortedTickets"]);
                    setTickets(sortedTickets);
                    setIsLoading(false);
                }
            }["TicketList.useEffect.loadTickets"];
            loadTickets();
            const interval = setInterval(loadTickets, 1000);
            return ({
                "TicketList.useEffect": ()=>clearInterval(interval)
            })["TicketList.useEffect"];
        }
    }["TicketList.useEffect"], []);
    const handleReopen = (ticketId)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateTicket"])(ticketId, {
            status: "open",
            notes: "Ticket reopened by student."
        });
    };
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center py-24 gap-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xl font-black text-muted-foreground uppercase tracking-widest",
                    children: "Scanning Log Database..."
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 92,
            columnNumber: 7
        }, this);
    }
    if (tickets.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "border-4 border-dashed border-border/50 bg-muted/20 rounded-[3rem]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "py-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center flex flex-col items-center gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-24 h-24 bg-card rounded-3xl flex items-center justify-center shadow-xl border-2 border-border/50",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$it$2f$ticket$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "w-12 h-12 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                            lineNumber: 104,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-black text-foreground tracking-tighter",
                            children: "NO ACTIVE DISPATCHES"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                            lineNumber: 107,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg text-muted-foreground font-bold max-w-md",
                            children: "Submit a support ticket to begin the tracking process for your machine."
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                            lineNumber: 108,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                    lineNumber: 103,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                lineNumber: 102,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
            lineNumber: 101,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-10",
        children: tickets.map((ticket, index)=>{
            const status = statusConfig[ticket.status] || statusConfig.open;
            const isClosed = ticket.status === "closed";
            const canEdit = ticket.status === "open" || ticket.status === "assigned" || ticket.status === "in-progress";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-2 transition-all duration-500 rounded-[2.5rem] overflow-hidden group hover:scale-[1.01] hover:shadow-2xl relative", status.className),
                style: {
                    animationDelay: `${index * 50}ms`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                        lineNumber: 134,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "p-10 relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-20 w-20 bg-black text-white rounded-3xl flex flex-col items-center justify-center shadow-2xl border-b-6 border-white/20",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[10px] font-black opacity-60",
                                                        children: "ID#"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 140,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-2xl font-black leading-none",
                                                        children: ticket.id.split('-')[1]
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 139,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-3 mb-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-3 h-3 rounded-full animate-pulse", status.dotColor)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                                lineNumber: 145,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-xs font-black tracking-widest uppercase", status.textColor),
                                                                children: status.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                                lineNumber: 146,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 144,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3xl font-black text-zinc-900 dark:text-white tracking-tighter",
                                                        children: [
                                                            "Repair Ticket ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-zinc-400 font-bold",
                                                                children: [
                                                                    "#",
                                                                    ticket.id
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                                lineNumber: 149,
                                                                columnNumber: 37
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 143,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 138,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: "h-10 px-5 text-sm font-black bg-white text-black border-2 border-zinc-200 rounded-xl shadow-md uppercase",
                                                children: ticket.issueCategory
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 155,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-10 px-5 text-sm font-black rounded-xl shadow-md uppercase text-white border-0", ticket.priority === 'critical' ? 'bg-red-600 animate-pulse' : ticket.priority === 'high' ? 'bg-red-500' : ticket.priority === 'medium' ? 'bg-black' : 'bg-zinc-400'),
                                                children: [
                                                    ticket.priority,
                                                    " PRIORITY"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 158,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-2 ml-4",
                                                children: [
                                                    canEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        variant: "outline",
                                                        size: "sm",
                                                        onClick: ()=>onEdit(ticket),
                                                        className: "h-10 rounded-xl border-2 font-black text-xs uppercase gap-2 hover:bg-black hover:text-white transition-all",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                                lineNumber: 176,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Edit"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 170,
                                                        columnNumber: 23
                                                    }, this),
                                                    isClosed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        variant: "destructive",
                                                        size: "sm",
                                                        onClick: ()=>handleReopen(ticket.id),
                                                        className: "h-10 rounded-xl font-black text-xs uppercase gap-2 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                                lineNumber: 187,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Reopen"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 168,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 154,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 137,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 bg-muted rounded-2xl",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"], {
                                                    className: "w-8 h-8 text-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 198,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1",
                                                        children: "Hardware Fingerprint"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 202,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-lg font-black text-foreground truncate max-w-[180px] font-mono",
                                                        children: ticket.deviceMacAddress
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 203,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 201,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 bg-muted rounded-2xl",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                    className: "w-8 h-8 text-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                    lineNumber: 209,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 208,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1",
                                                        children: "Submitted On"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 212,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-lg font-black text-foreground",
                                                        children: new Date(ticket.createdAt).toLocaleDateString('en-GB', {
                                                            day: '2-digit',
                                                            month: 'short',
                                                            year: 'numeric'
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 213,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 211,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 207,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5 md:col-span-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 bg-muted rounded-2xl",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                    className: "w-8 h-8 text-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 218,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1",
                                                        children: "Lead Instructor"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 222,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-lg font-black text-foreground",
                                                        children: ticket.instructorName || "UNASSIGNED"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 223,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 221,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 217,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 196,
                                columnNumber: 15
                            }, this),
                            ticket.tags && ticket.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-10 flex flex-wrap gap-2 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mr-2",
                                        children: "System Tags:"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 231,
                                        columnNumber: 19
                                    }, this),
                                    ticket.tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-4 py-1.5 bg-black text-white text-[10px] font-black rounded-full shadow-lg shadow-black/10 uppercase tracking-tighter",
                                            children: tag
                                        }, tag, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                            lineNumber: 233,
                                            columnNumber: 21
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 230,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border-2 border-border/50 shadow-md",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MessageSquare, {
                                                        className: "w-6 h-6 text-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-xl font-black tracking-tight",
                                                        children: "Technical Report"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 245,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 243,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-lg font-bold text-zinc-700 dark:text-zinc-300 leading-relaxed italic",
                                                children: [
                                                    '"',
                                                    ticket.issueDescription,
                                                    '"'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 247,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 242,
                                        columnNumber: 17
                                    }, this),
                                    ticket.notes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-red-600 text-white p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(239,68,68,0.3)] relative overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-0 right-0 p-6 opacity-10",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Info, {
                                                    className: "w-16 h-16"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                    lineNumber: 255,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 254,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                        className: "w-6 h-6 text-zinc-100"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 258,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-xl font-black tracking-tight uppercase",
                                                        children: "IT COMMAND UPDATE"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                        lineNumber: 259,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 257,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-lg font-black leading-relaxed",
                                                children: ticket.notes
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 261,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 253,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 241,
                                columnNumber: 15
                            }, this),
                            ticket.estimatedRepairTime && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-10 pt-8 border-t-2 border-border/20 flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 text-muted-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Clock, {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 272,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-black uppercase tracking-widest",
                                                children: "Est. Resolution Time:"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                                lineNumber: 273,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 271,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-black text-primary tracking-tighter uppercase",
                                        children: ticket.estimatedRepairTime
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                        lineNumber: 275,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                                lineNumber: 270,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                        lineNumber: 136,
                        columnNumber: 13
                    }, this)
                ]
            }, ticket.id, true, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
                lineNumber: 125,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
_s(TicketList, "UjIZVJ/sY4/I1iiTFc4KiIhC4II=");
_c = TicketList;
var _c;
__turbopack_context__.k.register(_c, "TicketList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/common-issues-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addCommonIssue",
    ()=>addCommonIssue,
    "deleteCommonIssue",
    ()=>deleteCommonIssue,
    "getCommonIssues",
    ()=>getCommonIssues,
    "updateCommonIssue",
    ()=>updateCommonIssue
]);
let commonIssuesList = [];
const DEFAULT_ISSUES = [
    {
        issue: "Wi-Fi Not Connecting",
        category: "software",
        fixSteps: [
            "Check if Wi-Fi is enabled on your device",
            "Restart your Wi-Fi adapter (turn off and on)",
            "Forget the network and reconnect",
            "Update network drivers from Device Manager",
            "Reset network settings: Run 'ipconfig /release' and 'ipconfig /renew' in Command Prompt",
            "If still not working, restart your device"
        ]
    },
    {
        issue: "Laptop Won't Turn On",
        category: "hardware",
        fixSteps: [
            "Check if the power adapter is properly connected",
            "Try a different power outlet",
            "Remove the battery (if removable) and try powering on with adapter only",
            "Hold the power button for 30 seconds to reset power",
            "Check for any LED indicators on the device",
            "If no response, the battery or power board may need replacement"
        ]
    },
    {
        issue: "Screen Stays Black",
        category: "hardware",
        fixSteps: [
            "Check if the device is actually on (listen for fan sounds)",
            "Try connecting to an external monitor",
            "Adjust screen brightness (may be turned all the way down)",
            "Press Windows + P to check display settings",
            "Restart the device",
            "If external monitor works, the screen or display cable may be faulty"
        ]
    },
    {
        issue: "Keyboard Keys Not Responding",
        category: "hardware",
        fixSteps: [
            "Restart your device",
            "Check if specific keys or all keys are affected",
            "Update keyboard drivers from Device Manager",
            "Run Windows Troubleshooter for keyboard",
            "Check for physical damage or debris under keys",
            "Try an external keyboard to test if it's hardware or software"
        ]
    },
    {
        issue: "Software Crashes Frequently",
        category: "software",
        fixSteps: [
            "Close all running applications",
            "Update Windows and all software to latest versions",
            "Run Windows Memory Diagnostic tool",
            "Check Task Manager for high CPU/memory usage",
            "Uninstall recently installed software that may be causing conflicts",
            "Run System File Checker: 'sfc /scannow' in Command Prompt as Administrator",
            "If issue persists, backup data and perform a clean reinstall"
        ]
    },
    {
        issue: "Slow Performance",
        category: "software",
        fixSteps: [
            "Close unnecessary programs running in background",
            "Check available disk space (need at least 10% free)",
            "Run Disk Cleanup to remove temporary files",
            "Disable startup programs you don't need",
            "Scan for malware and viruses",
            "Defragment hard drive (if using HDD, not SSD)",
            "Check Task Manager for programs using excessive resources",
            "Consider upgrading RAM if consistently slow"
        ]
    },
    {
        issue: "No Sound/Audio",
        category: "hardware",
        fixSteps: [
            "Check if volume is muted or turned down",
            "Verify audio output device is selected correctly",
            "Test with headphones to isolate speaker issue",
            "Update audio drivers from Device Manager",
            "Run Windows Audio Troubleshooter",
            "Check audio settings in Windows Sound settings",
            "Restart Windows Audio service"
        ]
    },
    {
        issue: "Touchpad Not Working",
        category: "hardware",
        fixSteps: [
            "Check if touchpad is disabled (usually Fn + F key)",
            "Restart your device",
            "Update touchpad drivers from manufacturer website",
            "Check touchpad settings in Windows Settings",
            "Clean the touchpad surface",
            "Try an external mouse to verify if it's hardware issue"
        ]
    },
    {
        issue: "Battery Not Charging",
        category: "hardware",
        fixSteps: [
            "Check if the charging cable is properly connected",
            "Try a different power outlet",
            "Inspect the charging port for debris or damage",
            "Try a different charging adapter if available",
            "Check battery health in Windows Battery settings",
            "Remove battery (if removable) and reinsert it",
            "Update BIOS/UEFI firmware from manufacturer website",
            "If battery is swollen or damaged, stop using immediately and contact IT"
        ]
    },
    {
        issue: "Blue Screen of Death (BSOD)",
        category: "software",
        fixSteps: [
            "Note the error code displayed on the blue screen",
            "Restart your device and see if the issue persists",
            "Check for Windows updates and install them",
            "Update all device drivers, especially graphics and chipset drivers",
            "Run Windows Memory Diagnostic tool",
            "Check disk for errors: Run 'chkdsk C: /f' in Command Prompt as Administrator",
            "Run System File Checker: 'sfc /scannow' in Command Prompt as Administrator",
            "Check Event Viewer for specific error details",
            "If issue continues, backup data and perform a system restore or clean reinstall"
        ]
    }
];
const initializeIssues = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const stored = localStorage.getItem("commonIssues");
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            commonIssuesList = parsed;
            return;
        } catch (e) {
            console.error("Error parsing stored common issues:", e);
        }
    }
    // Use default issues if no localStorage data
    commonIssuesList = DEFAULT_ISSUES;
    saveIssues();
};
const saveIssues = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem("commonIssues", JSON.stringify(commonIssuesList));
    }
};
function getCommonIssues() {
    initializeIssues();
    return [
        ...commonIssuesList
    ];
}
function addCommonIssue(issue) {
    initializeIssues();
    commonIssuesList.push(issue);
    saveIssues();
}
function deleteCommonIssue(index) {
    initializeIssues();
    if (index >= 0 && index < commonIssuesList.length) {
        commonIssuesList.splice(index, 1);
        saveIssues();
    }
}
function updateCommonIssue(index, issue) {
    initializeIssues();
    if (index >= 0 && index < commonIssuesList.length) {
        commonIssuesList[index] = issue;
        saveIssues();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CommonIssueCard",
    ()=>CommonIssueCard,
    "getCommonIssuesList",
    ()=>getCommonIssuesList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/lightbulb.js [app-client] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$common$2d$issues$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/common-issues-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function getCommonIssuesList() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$common$2d$issues$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCommonIssues"])();
}
function CommonIssueCard({ issue, index }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "border-2 border-border/50 hover:border-primary/50 transition-all duration-500 rounded-[2.5rem] overflow-hidden group hover:scale-[1.01] hover:shadow-2xl bg-card relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-10 relative z-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col md:flex-row items-start gap-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-shrink-0 w-20 h-20 rounded-3xl bg-black text-white flex flex-col items-center justify-center shadow-xl border-b-6 border-white/20 group-hover:rotate-6 transition-transform",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] font-black opacity-60",
                                    children: "REF"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-2xl font-black leading-none",
                                    children: String(index + 1).padStart(2, '0')
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                    lineNumber: 32,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 space-y-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2", issue.category === "hardware" ? "bg-red-50 text-red-600 border-red-600/20" : "bg-black text-white border-black"),
                                                    children: issue.category === "hardware" ? "PHYSICAL COMPONENT" : "SYSTEM ARCHITECTURE"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 17
                                                }, this),
                                                index === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-1 text-primary animate-pulse",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                            className: "w-4 h-4 fill-current"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                            lineNumber: 48,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[10px] font-black uppercase tracking-widest",
                                                            children: "MOST COMMON"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                            lineNumber: 49,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                            lineNumber: 37,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                    className: "w-8 h-8 text-primary shrink-0 mt-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-3xl font-black text-foreground tracking-tighter leading-tight uppercase italic group-hover:text-primary transition-colors",
                                                    children: issue.issue
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 56,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-6 bg-muted/30 p-8 rounded-[2rem] border-2 border-dashed border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-all",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                    className: "w-6 h-6 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 64,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "text-sm font-black text-muted-foreground tracking-[0.2em] uppercase",
                                                    children: "Resolution Protocol"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 65,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                            lineNumber: 63,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-5",
                                            children: issue.fixSteps.map((step, stepIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-5 group/step",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-shrink-0 w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-black text-xs mt-1 shadow-lg group-hover/step:translate-x-1 transition-transform",
                                                            children: stepIndex + 1
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                            lineNumber: 71,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-lg font-bold text-foreground leading-relaxed flex-1 pt-1 opacity-90 group-hover/step:opacity-100 transition-opacity",
                                                            children: step
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                            lineNumber: 74,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, stepIndex, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                    lineNumber: 70,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-4 flex justify-end",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 cursor-default",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-black uppercase tracking-widest",
                                                children: "Follow protocol precisely"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                lineNumber: 84,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                                lineNumber: 85,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = CommonIssueCard;
var _c;
__turbopack_context__.k.register(_c, "CommonIssueCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LazyCommonIssueCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$common$2d$issues$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function LazyCommonIssueCard({ issue, index }) {
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LazyCommonIssueCard.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "LazyCommonIssueCard.useEffect": (entries)=>{
                    entries.forEach({
                        "LazyCommonIssueCard.useEffect": (entry)=>{
                            if (entry.isIntersecting) {
                                setIsVisible(true);
                                observer.unobserve(entry.target);
                            }
                        }
                    }["LazyCommonIssueCard.useEffect"]);
                }
            }["LazyCommonIssueCard.useEffect"], {
                rootMargin: "100px",
                threshold: 0.1
            });
            if (cardRef.current) {
                observer.observe(cardRef.current);
            }
            return ({
                "LazyCommonIssueCard.useEffect": ()=>{
                    if (cardRef.current) {
                        observer.unobserve(cardRef.current);
                    }
                }
            })["LazyCommonIssueCard.useEffect"];
        }
    }["LazyCommonIssueCard.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: cardRef,
        className: "min-h-[300px]",
        children: isVisible ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$common$2d$issues$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommonIssueCard"], {
            issue: issue,
            index: index
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx",
            lineNumber: 47,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-[300px] bg-card border-2 border-dashed border-border/50 rounded-[2.5rem] flex flex-col items-center justify-center gap-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx",
                    lineNumber: 50,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-black text-muted-foreground uppercase tracking-widest",
                    children: "Loading Protocol..."
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx",
            lineNumber: 49,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(LazyCommonIssueCard, "KDyJV7MKTzS4LMUqFI7w0M4U33E=");
_c = LazyCommonIssueCard;
var _c;
__turbopack_context__.k.register(_c, "LazyCommonIssueCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudentPortal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/tabs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TicketIcon$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/ticket.js [app-client] (ecmascript) <export default as TicketIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/wrench.js [app-client] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$ticket$2d$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/ticket-list.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$common$2d$issues$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/common-issues.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$lazy$2d$common$2d$issue$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/student/lazy-common-issue-card.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
function StudentPortal() {
    const handleLogout = ()=>{
        window.location.href = "/";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-50 bg-card border-b border-border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-4 sm:px-6 lg:px-8 py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold text-foreground",
                                        children: "Student Portal"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 22,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground mt-0.5",
                                        children: "Track your device repairs"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                lineNumber: 21,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "ghost",
                                size: "sm",
                                onClick: handleLogout,
                                className: "gap-2 hover:bg-destructive/10 hover:text-destructive rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 31,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: "Logout"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 32,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8 py-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tabs"], {
                    defaultValue: "tickets",
                    className: "w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsList"], {
                                    className: "bg-card border border-border rounded-lg p-1.5 shadow-sm gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                            value: "tickets",
                                            className: "gap-2 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm font-medium transition-all",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TicketIcon$3e$__["TicketIcon"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 46,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hidden sm:inline",
                                                    children: "My Tickets"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "sm:hidden",
                                                    children: "Tickets"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 48,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                            lineNumber: 42,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                            value: "common-issues",
                                            className: "gap-2 rounded-md data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground data-[state=active]:shadow-sm font-medium transition-all",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hidden sm:inline",
                                                    children: "Common Issues"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "sm:hidden",
                                                    children: "Issues"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                    lineNumber: 56,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/student/new-ticket",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        className: "gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md hover:shadow-lg transition-all rounded-lg w-full sm:w-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                                lineNumber: 61,
                                                columnNumber: 17
                                            }, this),
                                            "New Ticket"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                            value: "tickets",
                            className: "space-y-4 mt-6 animate-fade-in",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$ticket$2d$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                            value: "common-issues",
                            className: "space-y-4 mt-6 animate-fade-in",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$common$2d$issues$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCommonIssuesList"])().map((issue, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$student$2f$lazy$2d$common$2d$issue$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        issue: issue,
                                        index: index
                                    }, index, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                        lineNumber: 74,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/student/page.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_c = StudentPortal;
var _c;
__turbopack_context__.k.register(_c, "StudentPortal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_ITSys_TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d_dc66d8cf._.js.map