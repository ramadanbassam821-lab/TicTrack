"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Language = "en" | "ar"

const arabicTextMap: Record<string, string> = {
  "Dashboard": "لوحة المعلومات",
  "Management Dashboard": "لوحة إدارة الدعم",
  "Overdue Feed": "الطلبات المتأخرة",
  "All Tickets Feed": "جميع الطلبات",
  "Sync Stream": "تحديث البيانات",
  "Tickets Feed": "قائمة الطلبات",
  "Protocol Canvas": "لوحة البروتوكولات",
  "Export Data": "تصدير البيانات",
  "Active Tickets": "الطلبات النشطة",
  "Decrypting Data Streams...": "جارٍ تحميل البيانات...",
  "Live System Pulse": "حالة النظام المباشرة",
  "Search by Student Name, ID, Model, or Company...": "ابحث باسم الطالب أو الرقم أو الطراز أو الشركة...",
  "All Devices": "جميع الأجهزة",
  "Filter Date": "تصفية حسب التاريخ",
  "Total Tickets": "إجمالي الطلبات",
  "All Tickets Submitted": "جميع الطلبات المقدمة",
  "In Progress": "قيد التنفيذ",
  "Currently Being Fixed": "يتم إصلاحها حاليًا",
  "Pending Review": "بانتظار المراجعة",
  "Awaiting Decision": "بانتظار القرار",
  "Student Year Breakdown": "طلبات الطلاب حسب الصف",
  "Tickets by Academic Year": "الطلبات حسب السنة الدراسية",
  "Common Issues": "المشكلات الشائعة",
  "Most Frequent Problem Types": "أنواع المشكلات الأكثر تكرارًا",
  "Repair Status": "حالة الإصلاح",
  "Current Ticket Status": "حالة الطلب الحالية",
  "Department Split": "توزيع الأقسام",
  "No Active Tickets": "لا توجد طلبات نشطة",
  "Immediate Response Required": "يتطلب استجابة فورية",
  "Action Required": "إجراء مطلوب",
  "No Pending Approvals": "لا توجد موافقات معلقة",
  "Student Identity": "هوية الطالب",
  "Device Model": "طراز الجهاز",
  "Vendor Details": "بيانات المورد",
  "Pending Vendor Assignment": "بانتظار تعيين المورد",
  "Confirm Rejection": "تأكيد الرفض",
  "Rejection Notice": "سبب الرفض",
  "Authorize Cost": "اعتماد التكلفة",
  "Estimated Cost (EGP)": "التكلفة التقديرية (جنيه)",
  "Decision Archive": "سجل القرارات",
  "Historic Approval Log": "سجل الموافقات السابق",
  "No Archive Found": "لا يوجد سجل",
  "Request Denied": "تم رفض الطلب",
  "Authorized Cost": "التكلفة المعتمدة",
  "Rejection Reason": "سبب الرفض",
  "Financial Command": "مركز الإدارة المالية",
  "Live Approval Metrics": "مقاييس الموافقة المباشرة",
  "Approved (Mo.)": "الموافق عليها هذا الشهر",
  "Authorized Repairs": "إصلاحات معتمدة",
  "Rejected": "مرفوضة",
  "Denied Requests": "طلبات مرفوضة",
  "Total Approved Cost": "إجمالي التكلفة المعتمدة",
  "Decision Matrix": "مصفوفة القرارات",
  "Approval vs Rejection Ratio": "نسبة الموافقة إلى الرفض",
  "Financial Velocity Stream": "مؤشرات حركة المصروفات",
  "Analyzing Financial Streams...": "جارٍ تحليل البيانات المالية...",
  "Ticket Not Found": "الطلب غير موجود",
  "Return to Dashboard": "العودة إلى لوحة المعلومات",
  "Ticket Command": "إدارة الطلب",
  "Cancel": "إلغاء",
  "Save Updates": "حفظ التحديثات",
  "Workflow Status": "حالة سير العمل",
  "Resolution Notes (Public)": "ملاحظات الحل (للطلاب)",
  "Internal Logs (Private)": "السجل الداخلي (خاص)",
  "VISIBLE TO STUDENT": "مرئي للطالب",
  "Payment Pending": "بانتظار السداد",
  "External Repair Logistics": "إجراءات الإصلاح الخارجي",
  "Tracking & Vendor Info": "بيانات التتبع والمورد",
  "Tracking / Ref Number": "رقم التتبع / المرجع",
  "Ticket Details": "تفاصيل الطلب",
  "Priority Level": "مستوى الأولوية",
  "Smart Tags": "الوسوم الذكية",
  "Describe the solution or current status for the student...": "اكتب الحل أو الحالة الحالية للطالب...",
  "e.g. Official HP Service Center": "مثال: مركز صيانة HP المعتمد",
  "Step": "خطوة",
  "Live Summary": "ملخص مباشر",
  "STUDENT": "الطالب",
  "HARDWARE": "الأجهزة",
  "ISSUE": "المشكلة",
  "Mission Progress": "تقدم الطلب",
  "Phase": "المرحلة",
  "PREVIOUS": "السابق",
  "CONTINUE": "متابعة",
  "UPDATING...": "جارٍ التحديث...",
  "SUBMITTING...": "جارٍ الإرسال...",
  "UPDATE TICKET": "تحديث الطلب",
  "SUBMIT TICKET": "إرسال الطلب",
  "Who are you?": "من أنت؟",
  "Verify your identity to proceed with support.": "تحقق من هويتك للمتابعة إلى الدعم.",
  "Teacher Information": "بيانات المعلم",
  "Enter your details to submit a teacher support ticket.": "أدخل بياناتك لإرسال طلب دعم للمعلم.",
  "Teacher Name": "اسم المعلم",
  "Full Name": "الاسم الكامل",
  "Enter your full name": "أدخل اسمك الكامل",
  "Department / Session": "القسم / الحصة",
  "Session Instructor": "المحاضر المسؤول",
  "Select department...": "اختر القسم...",
  "Select instructor...": "اختر المحاضر...",
  "Search staff...": "ابحث عن الموظف...",
  "Technician not found": "لم يتم العثور على فني",
  "Grade Year": "الصف",
  "SENIOR": "ثالث ثانوي",
  "WHEELER": "ويــلر",
  "JUNIOR": "إعدادي",
  "Student": "طالب",
  "Teacher": "معلم",
  "IT Staff": "فني دعم",
  "Close navigation": "إغلاق القائمة",
  "Try again": "حاول مرة أخرى",
  "Update Dispatch": "تحديث الطلب",
  "Loading Protocol...": "جارٍ تحميل البروتوكول...",
  "Priority Fix": "حل ذو أولوية",
  "Resolution Protocol": "بروتوكول الحل",
  "Pro Tip": "نصيحة",
  "Internal Notes": "ملاحظات داخلية",
  "Deploy New Protocol": "إضافة بروتوكول جديد",
  "New Logic Stream": "منطق دعم جديد",
  "Initial Sequence": "الخطوات الأولية",
  "Enter Step...": "أدخل خطوة...",
  "Initialize Card": "إنشاء البطاقة",
  "Restoration Sequence": "خطوات الاستعادة",
  "System Registry Updated Successfully": "تم تحديث سجل النظام بنجاح",
  "Define Common Protocol": "تعريف بروتوكول مشترك",
  "Establishing Automated Support Signatures": "إنشاء علامات دعم تلقائية",
  "Operational Signature": "المعلومات التشغيلية",
  "Protocol Identifier / Title": "معرف / عنوان البروتوكول",
  "Sector Category": "تصنيف القسم",
  "Inject Sequence Step": "إضافة خطوة",
  "Abort Protocol": "إلغاء البروتوكول",
  "Encoding...": "جارٍ المعالجة...",
  "Authorize Registry Injection": "اعتماد الإضافة إلى السجل",
  "Export Data Stream": "تصدير تدفق البيانات",
  "Available Fields": "الحقول المتاحة",
  "Deselect All": "إلغاء تحديد الكل",
  "Select All": "تحديد الكل",
  "Purge Directives": "إزالة عوامل التصفية",
  "Filter Console Grid": "شبكة أدوات التصفية",
  "Priority Selector": "اختيار الأولوية",
  "Category Selector": "اختيار الفئة",
  "Grade Segment": "اختيار الصف",
  "Tag Selector": "اختيار الوسوم",
  "Sort Order": "ترتيب الطلبات",
  "Grouping Mode": "طريقة التجميع",
  "Time Horizon": "الفترة الزمنية",
  "Loading...": "جارٍ التحميل...",
  "English": "الإنجليزية",
  "Arabic": "العربية",
  "Language": "اللغة",
  "Close": "إغلاق",
  "Save": "حفظ",
  "Submit": "إرسال",
  "Search": "بحث",
  "Filters": "عوامل التصفية",
  "Reset": "إعادة الضبط",
  "Status": "الحالة",
  "Priority": "الأولوية",
  "Category": "الفئة",
  "Date": "التاريخ",
  "Open": "مفتوح",
  "Resolved": "تم الحل",
  "Closed": "مغلق",
  "All": "الكل",
  "New": "جديد",
  "Low": "منخفضة",
  "Medium": "متوسطة",
  "High": "مرتفعة",
  "Critical": "حرجة",
  "Urgent": "عاجل",
  "Normal": "عادي",
  "N/A": "غير متاح",
  "No tickets found": "لا توجد طلبات",
  "No tickets yet": "لا توجد طلبات بعد",
  "of": "من",
  "tickets": "طلبات",
  "Unknown": "غير معروف",
}

const dictionaries = {
  en: {
    signIn: "Sign in", fullName: "Full name", userId: "Student / Teacher ID",
    email: "Email address", password: "Password", remember: "Remember me",
    invalidLogin: "Invalid email or password", itPortal: "IT Portal",
    deviceSupport: "Device support", demoPrompt: "Choose a demo account",
    useDemo: "Use demo account", namePlaceholder: "Enter your name",
    idPlaceholder: "e.g. STU-001", dashboard: "Dashboard", myTickets: "My tickets",
    tickets: "Tickets",
    commonIssues: "Common issues", mainMenu: "Main menu", createTicket: "Create ticket",
    student: "Student", access: "Access", logout: "Log out", overview: "Overview",
    supportOverview: "Support overview", tryAgain: "Try again", retry: "Please try again",
    refreshFailed: "We couldn't refresh your tickets. Check your connection and try again.",
    editTicket: "Edit support ticket", updateTicket: "Update ticket",
    createSupportTicket: "Create support ticket", getHelp: "Get help with your school device",
    back: "Back", theme: "Toggle theme", language: "Language",
    teacherPortal: "Teacher support portal", submitTrack: "Submit and track device support tickets",
    itRole: "Admin",
    allTickets: "All tickets", overdue: "Overdue", open: "Open / New", reopened: "Reopened",
    underRepair: "Under repair", resolved: "Resolved", archived: "Archived",
    commandCenter: "Command center", technician: "Technician", approvalDashboard: "Approval dashboard",
    awaitingApproval: "Awaiting approval", approvalHistory: "Approval history", logoutSystem: "Log out",
    loading: "Loading...", emptyTickets: "No tickets found", emptyTicketsHint: "Create a ticket or adjust your filters.",
    search: "Search", filters: "Filters", reset: "Reset", status: "Status", priority: "Priority",
    category: "Category", date: "Date", low: "Low", medium: "Medium", high: "High", critical: "Critical",
    studentPortal: "Student Portal", supportHub: "Support Hub", create: "Create",
    totalTickets: "Total Tickets", inProgress: "In Progress", completed: "Completed",
    allYourTickets: "All your tickets", currentlyBeingFixed: "Currently being fixed",
    readyForPickup: "Ready for pickup", closedTickets: "Closed tickets",
    priorityLevels: "Priority Levels", ticketsByPriority: "Your tickets by priority",
    commonIssuesTitle: "Common Issues", mostFrequent: "Most frequent problem types",
    repairProgress: "Repair Progress", currentStatus: "Current status of tickets",
    ticketStatus: "Ticket Status", overviewAllTickets: "Overview of all tickets",
    noTickets: "No tickets yet", noTicketsHint: "Create your first support ticket when you need help.",
    searchTickets: "Search ticket ID or description", systemReset: "System Reset",
    urgent: "Urgent", normal: "Normal", assigned: "Assigned",
    waitingExternal: "Waiting externally",
    deflectionTitle: "Maybe one of these helps?",
    deflectionHint: "Try a quick fix before creating a ticket.",
    ticketProgress: "Ticket progress", ticketSummary: "Ticket summary",
    department: "Department", year: "Year", device: "Device", hostName: "Host name",
    updateDispatch: "Update Dispatch",
  },
  ar: {
    signIn: "تسجيل الدخول", fullName: "الاسم الكامل", userId: "رقم الطالب / المعلم",
    email: "البريد الإلكتروني", password: "كلمة المرور", remember: "تذكرني",
    invalidLogin: "البريد الإلكتروني أو كلمة المرور غير صحيحة", itPortal: "بوابة تقنية المعلومات",
    deviceSupport: "دعم الأجهزة", demoPrompt: "اختر حسابًا تجريبيًا",
    useDemo: "استخدم الحساب التجريبي", namePlaceholder: "أدخل اسمك",
    idPlaceholder: "مثال: STU-001", dashboard: "لوحة المعلومات", myTickets: "طلباتي",
    tickets: "الطلبات",
    commonIssues: "المشكلات الشائعة", mainMenu: "القائمة الرئيسية", createTicket: "إنشاء طلب",
    student: "طالب", access: "الوصول", logout: "تسجيل الخروج", overview: "نظرة عامة",
    supportOverview: "نظرة عامة على الدعم", tryAgain: "حاول مرة أخرى", retry: "يرجى المحاولة مرة أخرى",
    refreshFailed: "تعذر تحديث طلباتك. تحقق من الاتصال ثم حاول مرة أخرى.",
    editTicket: "تعديل طلب الدعم", updateTicket: "تحديث الطلب",
    createSupportTicket: "إنشاء طلب دعم", getHelp: "احصل على المساعدة لجهازك المدرسي",
    back: "رجوع", theme: "تبديل المظهر", language: "اللغة",
    teacherPortal: "بوابة دعم المعلمين", submitTrack: "إرسال طلبات دعم الأجهزة ومتابعتها",
    itRole: "مسؤول",
    allTickets: "جميع الطلبات", overdue: "متأخر", open: "مفتوح / جديد", reopened: "أُعيد فتحه",
    underRepair: "قيد الإصلاح", resolved: "تم الحل", archived: "مؤرشف",
    commandCenter: "مركز التحكم", technician: "فني", approvalDashboard: "لوحة الموافقات",
    awaitingApproval: "بانتظار الموافقة", approvalHistory: "سجل الموافقات", logoutSystem: "تسجيل الخروج",
    loading: "جارٍ التحميل...", emptyTickets: "لا توجد طلبات", emptyTicketsHint: "أنشئ طلبًا أو غيّر خيارات البحث.",
    search: "بحث", filters: "عوامل التصفية", reset: "إعادة ضبط", status: "الحالة", priority: "الأولوية",
    category: "الفئة", date: "التاريخ", low: "منخفضة", medium: "متوسطة", high: "مرتفعة", critical: "حرجة",
    studentPortal: "بوابة الطالب", supportHub: "مركز الدعم", create: "إنشاء",
    totalTickets: "إجمالي الطلبات", inProgress: "قيد التنفيذ", completed: "مكتمل",
    allYourTickets: "جميع طلباتك", currentlyBeingFixed: "يتم إصلاحها حاليًا",
    readyForPickup: "جاهزة للاستلام", closedTickets: "الطلبات المغلقة",
    priorityLevels: "مستويات الأولوية", ticketsByPriority: "طلباتك حسب الأولوية",
    commonIssuesTitle: "المشكلات الشائعة", mostFrequent: "أنواع المشكلات الأكثر تكرارًا",
    repairProgress: "تقدم الإصلاح", currentStatus: "الحالة الحالية للطلبات",
    ticketStatus: "حالة الطلب", overviewAllTickets: "نظرة عامة على جميع الطلبات",
    noTickets: "لا توجد طلبات بعد", noTicketsHint: "أنشئ أول طلب دعم عند حاجتك للمساعدة.",
    searchTickets: "ابحث برقم الطلب أو الوصف", systemReset: "إعادة ضبط النظام",
    urgent: "عاجل", normal: "عادي", assigned: "مُسند",
    waitingExternal: "بانتظار الطرف الخارجي",
    deflectionTitle: "هل تساعدك إحدى هذه الحلول؟",
    deflectionHint: "جرّب حلًا سريعًا قبل إنشاء الطلب.",
    ticketProgress: "تقدم الطلب", ticketSummary: "ملخص الطلب",
    department: "القسم", year: "الصف", device: "الجهاز", hostName: "اسم الجهاز",
    updateDispatch: "تحديث الطلب",
  },
} as const

type Dictionary = (typeof dictionaries)["en"]

interface I18nContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: keyof Dictionary) => string
  dir: "ltr" | "rtl"
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const saved = localStorage.getItem("tictrack-language")
    const initial = saved === "ar" ? "ar" : "en"
    setLanguageState(initial)
  }, [])

  useEffect(() => {
    const dir = language === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = language
    document.documentElement.dir = dir

    const translateElement = (root: Node) => {
      if (language !== "ar") return
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      const textNodes: Text[] = []
      let node = walker.nextNode()
      while (node) {
        textNodes.push(node as Text)
        node = walker.nextNode()
      }
      textNodes.forEach((textNode) => {
        const original = textNode.textContent?.trim() || ""
        if (arabicTextMap[original]) textNode.textContent = textNode.textContent!.replace(original, arabicTextMap[original])
      })

      const elements = root instanceof Element
        ? [root, ...Array.from(root.querySelectorAll("*"))]
        : root instanceof Document
          ? Array.from(root.querySelectorAll("*"))
          : []
      elements.forEach((element) => {
        const placeholder = element.getAttribute("placeholder")
        if (placeholder && arabicTextMap[placeholder]) element.setAttribute("placeholder", arabicTextMap[placeholder])
        const ariaLabel = element.getAttribute("aria-label")
        if (ariaLabel && arabicTextMap[ariaLabel]) element.setAttribute("aria-label", arabicTextMap[ariaLabel])
      })
    }

    translateElement(document.body)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((addedNode) => translateElement(addedNode))
        if (mutation.type === "characterData") translateElement(mutation.target)
      })
    })
    if (language === "ar") {
      observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    }
    return () => observer.disconnect()
  }, [language])

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    localStorage.setItem("tictrack-language", next)
  }

  const value = useMemo<I18nContextValue>(() => ({
    language,
    setLanguage,
    dir: language === "ar" ? "rtl" : "ltr",
    t: (key) => dictionaries[language][key] ?? dictionaries.en[key] ?? key,
  }), [language])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used within I18nProvider")
  return context
}
