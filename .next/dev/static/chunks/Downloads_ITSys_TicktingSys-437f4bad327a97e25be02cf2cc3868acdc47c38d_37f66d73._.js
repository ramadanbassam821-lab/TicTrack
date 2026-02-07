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
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Input;
;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/label.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@radix-ui/react-label/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
function Label({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/label.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = Label;
;
var _c;
__turbopack_context__.k.register(_c, "Label");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/textarea.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
;
;
function Textarea({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        "data-slot": "textarea",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/textarea.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Textarea;
;
var _c;
__turbopack_context__.k.register(_c, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectScrollDownButton",
    ()=>SelectScrollDownButton,
    "SelectScrollUpButton",
    ()=>SelectScrollUpButton,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/@radix-ui/react-select/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDownIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUpIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
function Select({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "select",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = Select;
function SelectGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "select-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
_c1 = SelectGroup;
function SelectValue({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Value"], {
        "data-slot": "select-value",
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
_c2 = SelectValue;
function SelectTrigger({ className, size = 'default', children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "select-trigger",
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
                    className: "size-4 opacity-50"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_c3 = SelectTrigger;
function SelectContent({ className, children, position = 'popper', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "select-content",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md', position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1', className),
            position: position,
            ...props,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('p-1', position === 'popper' && 'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1'),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_c4 = SelectContent;
function SelectLabel({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "select-label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground px-2 py-1.5 text-xs', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_c5 = SelectLabel;
function SelectItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "select-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemText"], {
                children: children
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_c6 = SelectItem;
function SelectSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "select-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-border pointer-events-none -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 130,
        columnNumber: 5
    }, this);
}
_c7 = SelectSeparator;
function SelectScrollUpButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollUpButton"], {
        "data-slot": "select-scroll-up-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__["ChevronUpIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
            lineNumber: 151,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
_c8 = SelectScrollUpButton;
function SelectScrollDownButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollDownButton"], {
        "data-slot": "select-scroll-down-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
            lineNumber: 169,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx",
        lineNumber: 161,
        columnNumber: 5
    }, this);
}
_c9 = SelectScrollDownButton;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Select");
__turbopack_context__.k.register(_c1, "SelectGroup");
__turbopack_context__.k.register(_c2, "SelectValue");
__turbopack_context__.k.register(_c3, "SelectTrigger");
__turbopack_context__.k.register(_c4, "SelectContent");
__turbopack_context__.k.register(_c5, "SelectLabel");
__turbopack_context__.k.register(_c6, "SelectItem");
__turbopack_context__.k.register(_c7, "SelectSeparator");
__turbopack_context__.k.register(_c8, "SelectScrollUpButton");
__turbopack_context__.k.register(_c9, "SelectScrollDownButton");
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
    "getAllUniqueTags",
    ()=>getAllUniqueTags,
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
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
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
                status: "in-progress",
                createdAt: new Date(DEFAULT_CREATED_AT.getTime() - ONE_HOUR_MS),
                updatedAt: new Date("2024-11-13T00:00:00Z"),
                priority: "high",
                isExternal: true
            },
            {
                id: "TKT-002",
                studentId: "STU-005",
                studentName: "Sarah Connor",
                studentEmail: "sarah.connor@school.edu",
                department: "CS",
                year: "junior",
                classYear: "Junior 2",
                instructorName: "Eng: Yara",
                deviceType: "Dell Latitude",
                deviceMacAddress: "11:22:33:44:55:66",
                issueDescription: "Spilled coffee, keyboard sticky",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "waiting-external",
                createdAt: new Date(DEFAULT_CREATED_AT.getTime() - ONE_DAY_MS),
                updatedAt: new Date(),
                priority: "medium",
                isExternal: true,
                approvalStatus: "pending",
                externalRepairCompany: "Dell Official Support",
                externalTrackingNumber: "EXT-882939"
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
    let finalUpdates = {
        ...updates
    };
    // Status Change Logic
    if (updates.status === "waiting-external") {
        // If moving to waiting-external, ensure we have an approval status
        if (!mockTickets[index].approvalStatus && !finalUpdates.approvalStatus) {
            finalUpdates.approvalStatus = "pending";
        }
        // Auto-generate Unique Tracking Number if missing
        if (!mockTickets[index].externalTrackingNumber && !finalUpdates.externalTrackingNumber) {
            const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
            const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            finalUpdates.externalTrackingNumber = `EXT-${timestamp}${random}`;
        }
    }
    // Handle Reopened Status
    if (updates.status === "reopened") {
        finalUpdates.reopenedAt = new Date();
    }
    mockTickets[index] = {
        ...mockTickets[index],
        ...finalUpdates,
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
function getAllUniqueTags() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    initializeData();
    const tagSet = new Set();
    mockTickets.forEach((ticket)=>{
        if (ticket.tags && Array.isArray(ticket.tags)) {
            ticket.tags.forEach((tag)=>{
                if (tag && tag.trim()) {
                    tagSet.add(tag.trim());
                }
            });
        }
    });
    return Array.from(tagSet).sort();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UpdateTicketPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/textarea.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/monitor.js [app-client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/settings.js [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/hash.js [app-client] (ecmascript) <export default as Hash>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/ticket-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/lib/fireworks-store.ts [app-client] (ecmascript)");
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
;
;
;
const statusOptions = [
    {
        value: "open",
        label: "Open",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"],
        color: "bg-red-600",
        desc: "Ticket created, awaiting action"
    },
    {
        value: "reopened",
        label: "Reopened",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"],
        color: "bg-purple-600",
        desc: "Ticket reopened after resolution"
    },
    {
        value: "in-progress",
        label: "In Progress",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
        color: "bg-blue-600",
        desc: "Actively being worked on"
    },
    {
        value: "waiting-external",
        label: "Waiting External",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"],
        color: "bg-amber-600",
        desc: "Device sent for external repair"
    },
    {
        value: "resolved",
        label: "Resolved",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        color: "bg-emerald-600",
        desc: "Issue fixed, ready to close"
    },
    {
        value: "closed",
        label: "Closed",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
        color: "bg-zinc-800",
        desc: "Ticket archived"
    }
];
const priorityOptions = [
    {
        value: "low",
        label: "Low",
        color: "text-zinc-500"
    },
    {
        value: "medium",
        label: "Medium",
        color: "text-blue-400"
    },
    {
        value: "high",
        label: "High",
        color: "text-amber-400"
    },
    {
        value: "critical",
        label: "Critical",
        color: "text-red-500"
    }
];
function UpdateTicketPage() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [ticket, setTicket] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Form State
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("open");
    const [priority, setPriority] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("low");
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [internalNotes, setInternalNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [tags, setTags] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [tagInput, setTagInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    // External Repair State
    const [isExternal, setIsExternal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [externalCompany, setExternalCompany] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [trackingNumber, setTrackingNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [estimatedRepairTime, setEstimatedRepairTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UpdateTicketPage.useEffect": ()=>{
            if (params.id) {
                const foundTicket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTicketById"])(params.id);
                if (foundTicket) {
                    setTicket(foundTicket);
                    setStatus(foundTicket.status);
                    setPriority(foundTicket.priority || "low");
                    setNotes(foundTicket.notes || "");
                    setInternalNotes(foundTicket.internalNotes || "");
                    setTags(foundTicket.tags || []);
                    setIsExternal(foundTicket.isExternal || false);
                    setExternalCompany(foundTicket.externalRepairCompany || "");
                    setTrackingNumber(foundTicket.externalTrackingNumber || "");
                    setEstimatedRepairTime(foundTicket.estimatedRepairTime || "");
                }
                setLoading(false);
            }
        }
    }["UpdateTicketPage.useEffect"], [
        params.id
    ]);
    const handleSave = async ()=>{
        if (!ticket) return;
        setSaving(true);
        // Perform Update
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateTicket"])(ticket.id, {
            status,
            priority,
            notes,
            internalNotes,
            tags,
            isExternal: status === "waiting-external" ? true : isExternal,
            externalRepairCompany: externalCompany,
            externalTrackingNumber: trackingNumber,
            estimatedRepairTime
        });
        // Check for Celebration Condition
        if (status === "resolved" || status === "closed") {
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$fireworks$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFireworksStore"].getState().trigger(5000);
            router.push("/it");
        } else {
            // Normal delay simulation
            await new Promise((resolve)=>setTimeout(resolve, 800));
            router.push("/it");
        }
        if (status !== "resolved" && status !== "closed") {
            setSaving(false);
        }
    };
    // Define newTag function to fix missing function error
    const addNewTag = ()=>{
        const trimmed = tagInput.trim();
        if (trimmed && !tags.includes(trimmed)) {
            setTags([
                ...tags,
                trimmed
            ]);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$ticket$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addTag"])(trimmed);
            setTagInput("");
        }
    };
    const toggleTag = (tag)=>{
        if (tags.includes(tag)) {
            setTags(tags.filter((t)=>t !== tag));
        } else {
            setTags([
                ...tags,
                tag
            ]);
        }
    };
    if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-black flex items-center justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"
        }, void 0, false, {
            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
            lineNumber: 133,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
        lineNumber: 132,
        columnNumber: 9
    }, this);
    if (!ticket) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-black flex flex-col items-center justify-center text-white gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                className: "w-16 h-16 text-red-600"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 139,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold",
                children: "Ticket Not Found"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 140,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                onClick: ()=>router.push("/it"),
                children: "Return to Dashboard"
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 141,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
        lineNumber: 138,
        columnNumber: 9
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-black text-zinc-100 font-sans selection:bg-red-500/30",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 pointer-events-none overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px]"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                        lineNumber: 152,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                        lineNumber: 153,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 151,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        onClick: ()=>router.push("/it"),
                                        className: "hover:bg-zinc-800 rounded-full w-10 h-10 p-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 165,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                        lineNumber: 160,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                        className: "text-xl font-bold tracking-tight",
                                                        children: "Ticket Command"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 169,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "outline",
                                                        className: "text-zinc-400 border-zinc-700 bg-zinc-900/50",
                                                        children: ticket.id
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 170,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                lineNumber: 168,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 175,
                                                        columnNumber: 37
                                                    }, this),
                                                    ticket.studentName,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-zinc-700 mx-1",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 178,
                                                        columnNumber: 37
                                                    }, this),
                                                    ticket.deviceType
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                lineNumber: 174,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                        lineNumber: 167,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                lineNumber: 159,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: ()=>router.push("/it"),
                                        className: "border-zinc-700 bg-transparent hover:bg-zinc-800 text-zinc-300 font-bold",
                                        children: "Cancel"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                        lineNumber: 185,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleSave,
                                        disabled: saving,
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-red-600 hover:bg-red-500 text-white font-bold px-8 shadow-lg shadow-red-900/20 transition-all", saving && "opacity-50 cursor-not-allowed"),
                                        children: saving ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 201,
                                            columnNumber: 37
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                                    className: "w-4 h-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 41
                                                }, this),
                                                "Save Updates"
                                            ]
                                        }, void 0, true)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                lineNumber: 184,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                        lineNumber: 158,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                    lineNumber: 157,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 156,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "container mx-auto px-6 py-8 pb-32 max-w-7xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-2 space-y-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-zinc-800 p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-zinc-400 text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    className: "w-4 h-4 text-red-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 33
                                                }, this),
                                                "Workflow Status"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 222,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                                            children: statusOptions.map((option)=>{
                                                const isActive = status === option.value;
                                                const Icon = option.icon;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setStatus(option.value),
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex flex-col items-start p-5 rounded-2xl border-2 transition-all duration-300 group overflow-hidden text-left", isActive ? "border-red-500 bg-red-500/10 shadow-lg shadow-red-900/20 scale-[1.02]" : "border-zinc-800 bg-black/60 hover:bg-zinc-800 hover:border-zinc-700"),
                                                    children: [
                                                        isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 243,
                                                            columnNumber: 49
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-3 rounded-xl mb-3 transition-colors", isActive ? option.color : "bg-zinc-800 text-zinc-400 group-hover:text-white"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-6 h-6", isActive && "text-white")
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                lineNumber: 250,
                                                                columnNumber: 49
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 246,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("block font-black text-sm", isActive ? "text-white" : "text-zinc-400 group-hover:text-white"),
                                                                    children: option.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 254,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "block text-xs font-medium text-zinc-500 line-clamp-2",
                                                                    children: option.desc
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 260,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 253,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, option.value, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 41
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 227,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 221,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-zinc-800 p-8 flex flex-col h-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-zinc-400 text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                            className: "w-4 h-4 text-blue-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 275,
                                                            columnNumber: 37
                                                        }, this),
                                                        "Resolution Notes (Public)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 274,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                            value: notes,
                                                            onChange: (e)=>setNotes(e.target.value),
                                                            placeholder: "Describe the solution or current status for the student...",
                                                            className: "w-full h-full min-h-[200px] bg-black/60 border-2 border-zinc-800 rounded-xl resize-none focus-visible:ring-blue-500/20 focus-visible:border-blue-500/50 p-4 text-sm font-medium leading-relaxed"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 279,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute bottom-4 right-4 text-[10px] font-bold text-zinc-600 bg-zinc-900/80 px-2 py-1 rounded",
                                                            children: "VISIBLE TO STUDENT"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 285,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 278,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 273,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-zinc-800 p-8 flex flex-col h-full relative overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute top-0 right-0 p-4 opacity-5 pointer-events-none",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        className: "w-32 h-32"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 294,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-amber-500/80 text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 299,
                                                            columnNumber: 37
                                                        }, this),
                                                        "Internal Logs (Private)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 298,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                            value: internalNotes,
                                                            onChange: (e)=>setInternalNotes(e.target.value),
                                                            placeholder: "Technical details, admin notes, hidden observations...",
                                                            className: "w-full h-full min-h-[200px] bg-amber-950/10 border-2 border-amber-900/20 rounded-xl resize-none focus-visible:ring-amber-500/20 focus-visible:border-amber-500/30 p-4 text-sm font-medium leading-relaxed text-amber-100/80 placeholder:text-amber-900/40"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 303,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute bottom-4 right-4 text-[10px] font-bold text-amber-700 bg-amber-950/40 px-2 py-1 rounded border border-amber-900/20",
                                                            children: "IT STAFF ONLY"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 309,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 292,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 271,
                                    columnNumber: 25
                                }, this),
                                (status === "waiting-external" || isExternal) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-gradient-to-br from-amber-950/30 to-black rounded-[2rem] border-2 border-amber-900/30 p-8 animate-in fade-in slide-in-from-top-4 relative overflow-hidden",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 right-0 p-4",
                                            children: ticket.approvalStatus === 'approved' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: "bg-green-600 hover:bg-green-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider",
                                                children: "Approved"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                lineNumber: 322,
                                                columnNumber: 41
                                            }, this) : ticket.approvalStatus === 'rejected' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: "bg-red-600 hover:bg-red-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider",
                                                children: "Rejected"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                lineNumber: 324,
                                                columnNumber: 41
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: "bg-amber-600 hover:bg-amber-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider animate-pulse",
                                                children: "Payment Pending"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                lineNumber: 326,
                                                columnNumber: 41
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 320,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-2 bg-amber-600 text-white rounded-lg shadow-lg shadow-amber-900/20",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 332,
                                                        columnNumber: 41
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 331,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-amber-500 font-bold text-lg",
                                                            children: "External Repair Logistics"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 335,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-amber-500/60 text-xs font-medium uppercase tracking-wider",
                                                            children: "Tracking & Vendor Info"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 336,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 334,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 330,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                            className: "text-xs font-black text-zinc-500 uppercase",
                                                            children: "Vendor / Company"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 342,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                                    value: externalCompany,
                                                                    onChange: (e)=>setExternalCompany(e.target.value),
                                                                    placeholder: "e.g. Official HP Service Center",
                                                                    className: "h-14 bg-black/40 border-zinc-800 rounded-xl font-bold pl-12 focus-visible:border-amber-500/50"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 344,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                                    className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 350,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 343,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                            className: "text-xs font-black text-zinc-500 uppercase",
                                                            children: "Tracking / Ref Number"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 355,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                                    value: ticket.externalTrackingNumber || "Auto-generated on save",
                                                                    disabled: true,
                                                                    className: "h-14 bg-black/20 border-zinc-800/50 rounded-xl font-bold pl-12 text-zinc-500 italic cursor-not-allowed"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 357,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                                                                    className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-700"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 362,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 356,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 354,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 340,
                                            columnNumber: 33
                                        }, this),
                                        ticket.rejectionReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 p-4 bg-red-900/20 border border-red-900/40 rounded-xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-black text-red-500 uppercase tracking-wider mb-1",
                                                    children: "Rejection Reason"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 369,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-red-200 text-sm font-medium",
                                                    children: [
                                                        '"',
                                                        ticket.rejectionReason,
                                                        '"'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 370,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 368,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 318,
                                    columnNumber: 29
                                }, this),
                                "                    "
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                            lineNumber: 218,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-zinc-800 p-6 space-y-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-4",
                                            children: "Ticket Details"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 381,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[10px] font-bold text-zinc-600 uppercase",
                                                            children: "Priority Level"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 387,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
                                                            value: priority,
                                                            onValueChange: (v)=>setPriority(v),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                    className: "w-full h-12 bg-black border-zinc-800 rounded-xl font-bold mt-1.5 focus:ring-zinc-700",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                        lineNumber: 390,
                                                                        columnNumber: 45
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 389,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                    className: "bg-zinc-900 border-zinc-800 text-white",
                                                                    children: priorityOptions.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                            value: p.value,
                                                                            className: "font-bold cursor-pointer focus:bg-zinc-800",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("mr-2", p.color),
                                                                                    children: "●"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                                    lineNumber: 395,
                                                                                    columnNumber: 53
                                                                                }, this),
                                                                                " ",
                                                                                p.label
                                                                            ]
                                                                        }, p.value, true, {
                                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                            lineNumber: 394,
                                                                            columnNumber: 49
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 392,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 388,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 386,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[10px] font-bold text-zinc-600 uppercase",
                                                            children: "Est. Completion"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 403,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative mt-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                                    value: estimatedRepairTime,
                                                                    onChange: (e)=>setEstimatedRepairTime(e.target.value),
                                                                    placeholder: "e.g. 2 Days",
                                                                    className: "h-12 bg-black border-zinc-800 rounded-xl font-bold pl-10"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 405,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                    className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                                    lineNumber: 411,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 404,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 402,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 385,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 380,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-zinc-800 p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xs font-black text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-4 mb-4",
                                            children: "Smart Tags"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 419,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2 mb-4",
                                            children: tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: "secondary",
                                                    className: "bg-zinc-800 text-zinc-300 hover:bg-red-900/30 hover:text-red-400 cursor-pointer pl-3 pr-2 py-1.5 rounded-lg transition-colors group",
                                                    onClick: ()=>toggleTag(tag),
                                                    children: [
                                                        "#",
                                                        tag,
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                            className: "w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 432,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, tag, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 425,
                                                    columnNumber: 37
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 423,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                    value: tagInput,
                                                    onChange: (e)=>setTagInput(e.target.value),
                                                    onKeyDown: (e)=>e.key === "Enter" && addNewTag(),
                                                    placeholder: "Add new tag...",
                                                    className: "h-12 bg-black border-zinc-800 rounded-xl pr-12 text-sm font-medium placeholder:text-zinc-700"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 438,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    size: "sm",
                                                    variant: "ghost",
                                                    onClick: addNewTag,
                                                    className: "absolute right-1 top-1 bottom-1 w-10 p-0 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 451,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 445,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 437,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 418,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-zinc-900/80 rounded-[2rem] border border-zinc-800 p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-4 mb-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-12 h-12 bg-gradient-to-br from-zinc-800 to-black rounded-full flex items-center justify-center border border-zinc-700 shadow-inner",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "w-5 h-5 text-zinc-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                        lineNumber: 460,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 459,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "font-black text-white leading-tight",
                                                            children: ticket.studentName
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 463,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-bold text-zinc-500",
                                                            children: ticket.studentId
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 464,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 462,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 458,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3 text-sm font-medium",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between border-b border-zinc-800/50 pb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-600",
                                                            children: "Department"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 470,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-300",
                                                            children: ticket.department
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 471,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 469,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between border-b border-zinc-800/50 pb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-600",
                                                            children: "Year"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 474,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-300 capitalize",
                                                            children: ticket.year
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 475,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 473,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-600",
                                                            children: "Device"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 478,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-zinc-300 text-right",
                                                            children: ticket.deviceType
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                            lineNumber: 479,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                            lineNumber: 468,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                                    lineNumber: 457,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                            lineNumber: 377,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                    lineNumber: 215,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
                lineNumber: 214,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ITSys/TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d/app/it/update/[id]/page.tsx",
        lineNumber: 146,
        columnNumber: 9
    }, this);
}
_s(UpdateTicketPage, "uvbwci359BY/k1tZbVL175wBO1E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ITSys$2f$TicktingSys$2d$437f4bad327a97e25be02cf2cc3868acdc47c38d$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = UpdateTicketPage;
var _c;
__turbopack_context__.k.register(_c, "UpdateTicketPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_ITSys_TicktingSys-437f4bad327a97e25be02cf2cc3868acdc47c38d_37f66d73._.js.map