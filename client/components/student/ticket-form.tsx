"use client"

import type React from "react"
import { useState, useRef, useMemo, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { createTicket, updateTicket } from "@/lib/api/tickets"
import {
  CheckCircle, ChevronLeft, ChevronRight, HelpCircle, Monitor, Wifi,
  Battery, MousePointer, X, Check, ChevronsUpDown, ShieldCheck, Lock,
  Cpu, Tag, Search, Plus, Sparkles, MessageSquare, Info, Shield,
  ArrowRight, User, Settings, Layers
} from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

const ticketSchema = z.object({
  studentName: z.string().min(2, "Name must be at least 2 characters"),
  year: z.enum(["senior", "wheeler", "junior"]).optional(),
  classYear: z.string().optional(),
  instructorName: z.string().min(2, "Instructor name is required"),
  deviceType: z.string().optional(),
  deviceMacAddress: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "critical"]).optional(),
  issueCategory: z.string().optional(),
  customIssueTitle: z.string().optional().refine((val) => {
    if (!val) return true
    return val.trim().split(/\s+/).length <= 4
  }, "Title must be 4 words or less"),
  issueDescription: z.string().optional(),
  hostName: z.string().optional(),
  tags: z.array(z.string()).optional(),
}).refine((data) => {
  if (data.issueCategory === "other" && (!data.customIssueTitle || data.customIssueTitle.trim().length === 0)) {
    return false
  }
  return true
}, {
  message: "Problem title is required for 'Other' category",
  path: ["customIssueTitle"],
})

type TicketValues = z.infer<typeof ticketSchema>

const defaultValues: Partial<TicketValues> = {
  studentName: "",
  year: "senior",
  classYear: "",
  instructorName: "",
  deviceType: "HP Zbook G3",
  deviceMacAddress: "",
  hostName: "",
  priority: "low",
  issueCategory: "software",
  issueDescription: "",
  customIssueTitle: "",
  tags: [],
}

interface TicketFormProps {
  onTicketCreated: () => void
  initialData?: Partial<TicketValues>
  editingTicketId?: string
  submitterType?: "student" | "teacher"
}

const QUICK_PICKS = [
  {
    icon: <Wifi className="w-5 h-5" />,
    label: "No Wi-Fi",
    description: "I cannot connect to the school network.",
    category: "software",
    tags: ["No Wi-Fi", "Slow Wi-Fi"]
  },
  {
    icon: <Monitor className="w-5 h-5" />,
    label: "Broken Screen",
    description: "My laptop screen is cracked or not turning on.",
    category: "hardware",
    tags: ["Black Screen", "Hardware Failure"]
  },
  {
    icon: <Battery className="w-5 h-5" />,
    label: "Battery Issue",
    description: "My laptop battery drains very fast or doesn't charge.",
    category: "hardware",
    tags: ["No charging", "Overheating"]
  },
  {
    icon: <MousePointer className="w-5 h-5" />,
    label: "Trackpad/Mouse",
    description: "My trackpad cursor is freezing or jumping around.",
    category: "hardware",
    tags: ["Broken Keyboard", "Hardware Failure"]
  },
]

const INSTRUCTORS = [
  {
    label: "Departments",
    options: ["IT Department", "IS Department", "CS Department"]
  },
  {
    label: "Engineers",
    options: [
      "Eng: Rawan", "Eng: Youssef", "Eng: Alaa(M)", "Eng: Alaa(F)", "Eng: Mai",
      "Eng: Fadi", "Eng: Yara", "Eng: Mostafa", "Eng: Aya", "Eng: Dina",
      "Eng: Abdallah", "Eng: Sarah", "Eng: Marwa"
    ]
  },
  {
    label: "Teachers",
    options: [
      "Sayed", "Ahmed Kamil", "Ahmed Othman", "Samir", "Hisham", "Saber", "Mohammed Khalil"
    ]
  }
]

export default function TicketForm({ onTicketCreated, initialData, editingTicketId, submitterType = "student" }: TicketFormProps) {
  const { t } = useI18n()
  const [currentStep, setCurrentStep] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [submittedTicketId, setSubmittedTicketId] = useState<string>()
  const [submitError, setSubmitError] = useState("")
  const [loading, setLoading] = useState(false)
  const [instructorOpen, setInstructorOpen] = useState(false)
  const [isFetchingInfo, setIsFetchingInfo] = useState(false)
  const [showMacHelper, setShowMacHelper] = useState(false)
  const [showPermissionModal, setShowPermissionModal] = useState(false)

  const [tagSearch, setTagSearch] = useState("")
  const [allTags, setAllTags] = useState<string[]>([])
  const [commonIssues, setCommonIssues] = useState<Array<{ issue: string; fixSteps: string[]; category: string }>>([])

  useEffect(() => {
    // Fetch tags from backend API
    const fetchTags = async () => {
      try {
        const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5286/api'
        const response = await fetch(`${apiBaseUrl}/tickets/tags`)
        if (response.ok) {
          const tags = await response.json()
          setAllTags(tags)
        }
        const issuesResponse = await fetch(`${apiBaseUrl}/commonissues`)
        if (issuesResponse.ok) {
          const issues = await issuesResponse.json()
          setCommonIssues(Array.from(issues?.value || issues || []) as Array<{ issue: string; fixSteps: string[]; category: string }>)
        }
      } catch (error) {
        console.error('Failed to fetch tags:', error)
        setAllTags([]) // Fallback to empty array
      }
    }
    fetchTags()
  }, [])

  const form = useForm<TicketValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: initialData || defaultValues,
    mode: "onChange",
  })

  useEffect(() => {
    if (initialData) {
      Object.entries(initialData).forEach(([key, value]) => {
        form.setValue(key as any, value, { shouldValidate: true })
      })
    }
  }, [initialData, form])

  useEffect(() => {
    if (initialData || editingTicketId) return

    if (submitterType === "teacher") {
      form.setValue("year", "senior", { shouldValidate: false })
      form.setValue("classYear", "Teacher", { shouldValidate: true })
    }

    const currentUser = localStorage.getItem("currentUser")
    const savedName = localStorage.getItem("profileName")

    if (savedName?.trim()) {
      form.setValue("studentName", savedName.trim(), { shouldValidate: true })
    } else if (currentUser) {
      const nameFromEmail = currentUser
        .split("@")[0]
        .split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")

      if (nameFromEmail) {
        form.setValue("studentName", nameFromEmail, { shouldValidate: false })
      }
    }
  }, [initialData, editingTicketId, form, submitterType])

  const { watch, setValue, trigger } = form
  const watchedValues = watch()
  const watchedYear = watchedValues.year
  const selectedTags = watchedValues.tags || []
  const deflectionQuery = (
    watchedValues.customIssueTitle?.trim() ||
    watchedValues.issueDescription?.trim() ||
    ""
  ).toLowerCase()
  const deflectedIssues = useMemo(() => {
    if (deflectionQuery.length < 3) return []
    const stopWords = new Set(["the", "and", "for", "with", "not", "cant", "can't", "doesnt", "doesn't", "my", "please", "help"])
    const queryWords = deflectionQuery
      .replace(/[^\p{L}\p{N}\s-]/gu, " ")
      .split(/\s+/)
      .filter((word) => word.length > 2 && !stopWords.has(word))
    if (queryWords.length === 0) return []
    return commonIssues
      .map((issue) => {
        const haystack = `${issue.issue} ${(issue.fixSteps || []).join(" ")}`.toLowerCase()
        const score = queryWords.reduce((total, word) => total + (haystack.includes(word) ? 1 : 0), 0)
        return { ...issue, score }
      })
      .filter((issue) => issue.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  }, [commonIssues, deflectionQuery])

  const filteredTags = useMemo(() => {
    return allTags.filter(tag =>
      tag.toLowerCase().includes(tagSearch.toLowerCase())
    )
  }, [allTags, tagSearch])

  const playSelectionSound = (type: 'select' | 'deselect') => {
    if (typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'square';

      if (type === 'select') {
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.linearRampToValueAtTime(1000, audioCtx.currentTime + 0.05);
      } else {
        oscillator.frequency.setValueAtTime(400, audioCtx.currentTime);
        oscillator.frequency.linearRampToValueAtTime(300, audioCtx.currentTime + 0.05);
      }

      gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.05);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
      console.log('Audio error:', e);
    }
  }

  const getClassOptions = () => {
    const selectedYear = watchedYear || "senior"
    const yearNum = selectedYear === "senior" ? 4 : selectedYear === "wheeler" ? 5 : 3
    const baseNum = 1
    return Array.from({ length: 4 }, (_, i) => ({
      value: `${selectedYear.charAt(0).toUpperCase() + selectedYear.slice(1)} ${baseNum + i}`,
      label: `${selectedYear.charAt(0).toUpperCase() + selectedYear.slice(1)} ${baseNum + i}`,
    }))
  }

  const handleMacChange = (e: React.ChangeEvent<HTMLInputElement>, fieldChange: (value: string) => void) => {
    let value = e.target.value.toUpperCase()
    value = value.replace(/[^0-9A-F:]/g, "")
    const cleanValue = value.replace(/:/g, "")
    let formattedValue = ""
    for (let i = 0; i < cleanValue.length && i < 12; i++) {
      if (i > 0 && i % 2 === 0) {
        formattedValue += ":"
      }
      formattedValue += cleanValue[i]
    }
    fieldChange(formattedValue)
  }

  const handleGetDeviceInfo = () => {
    setShowPermissionModal(true)
  }

  const confirmFetchMac = async () => {
    setShowPermissionModal(false)
    setIsFetchingInfo(true)

    try {
      const response = await fetch("/api/device-info");
      const data = await response.json();

      if (data.macAddress) {
        setValue("deviceMacAddress", data.macAddress, { shouldValidate: true });
      }
      if (data.hostName) {
        setValue("hostName", data.hostName, { shouldValidate: true });
      }

      if (!data.macAddress && !data.hostName) {
        alert("Could not detect device info automatically.");
      }
    } catch (e) {
      console.error("Failed to fetch device info", e);
      alert("An error occurred while fetching device info.");
    } finally {
      setIsFetchingInfo(false);
    }
  }

  const toggleTag = (tag: string) => {
    const current = selectedTags
    const exists = current.includes(tag)
    const next = exists
      ? current.filter(t => t !== tag)
      : [...current, tag]

    setValue("tags", next, { shouldValidate: true })
    playSelectionSound(exists ? 'deselect' : 'select');
  }

  const addNewTag = () => {
    const trimmed = tagSearch.trim()
    if (trimmed) {
      // Add tag to local state only (will be saved with ticket)
      setAllTags(prev => prev.includes(trimmed) ? prev : [...prev, trimmed])
      if (!selectedTags.includes(trimmed)) {
        toggleTag(trimmed)
      }
      setTagSearch("")
    }
  }

  const handleQuickPick = (pick: typeof QUICK_PICKS[0]) => {
    setValue("issueCategory", pick.category)
    setValue("issueDescription", pick.description)
    const currentTags = [...selectedTags]
    pick.tags.forEach(tag => {
      if (!allTags.includes(tag)) {
        // Add tag to local state
        setAllTags(prev => prev.includes(tag) ? prev : [...prev, tag])
      }
      if (!currentTags.includes(tag)) currentTags.push(tag)
    })
    setValue("tags", currentTags, { shouldValidate: true })
    playSelectionSound('select');
  }

  const handleNext = async () => {
    let valid = false
    if (currentStep === 1) {
      valid = submitterType === "teacher"
        ? await trigger(["studentName", "instructorName"])
        : await trigger(["studentName", "year", "classYear", "instructorName"])
    } else if (currentStep === 2) {
      const deviceTypeValid = await trigger(["deviceType"])
      const macAddress = form.getValues("deviceMacAddress")?.trim() || ""
      const macAddressValid = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(macAddress)
      if (!macAddressValid) {
        form.setError("deviceMacAddress", { type: "manual", message: "Invalid MAC address (e.g., AA:BB:CC:DD:EE:FF)" })
      } else {
        form.clearErrors("deviceMacAddress")
      }
      valid = deviceTypeValid && macAddressValid
    } else if (currentStep === 3) {
      const issueDescription = form.getValues("issueDescription")?.trim() || ""
      const issueCategory = form.getValues("issueCategory")
      const customIssueTitle = form.getValues("customIssueTitle")?.trim()
      valid = await trigger(["issueCategory", "customIssueTitle", "priority", "issueDescription"])
      if (issueDescription.length < 10) {
        form.setError("issueDescription", { type: "manual", message: "Please provide more details about the issue" })
        valid = false
      }
      if (issueCategory === "other" && !customIssueTitle) {
        form.setError("customIssueTitle", { type: "manual", message: "Problem title is required for 'Other' category" })
        valid = false
      }
    }

    if (valid) {

      await new Promise(r => setTimeout(r, 50));
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isNavigating = useRef(false);

  const onMainAction = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isNavigating.current || loading) return;
    isNavigating.current = true;

    if (currentStep < 3) {
      await handleNext();

      setTimeout(() => {
        isNavigating.current = false;
      }, 400);
    } else {

      await form.handleSubmit(onSubmit)(e as any);
      isNavigating.current = false;
    }
  };

  const onSubmit = async (data: TicketValues) => {
    if (currentStep < 3) return;
    setLoading(true)
    setSubmitError("")
    try {
      if (editingTicketId) {
        const updatedTicket = await updateTicket(editingTicketId, {
          studentName: data.studentName,
          year: data.year as any,
          classYear: data.classYear || "",
          instructorName: data.instructorName,
          deviceType: data.deviceType as any,
          deviceMacAddress: data.deviceMacAddress || "",
          hostName: data.hostName,
          issueDescription: data.issueDescription || "",
          issueType: (data.issueCategory || "other") as any,
          issueCategory: (data.issueCategory || "other") as any,
          priority: data.priority || "low",
          tags: data.issueCategory === "other" && data.customIssueTitle
            ? [...(data.tags || []), data.customIssueTitle.toUpperCase()]
            : (data.tags || []),
        })
        if (!updatedTicket) throw new Error("The ticket update failed. Please try again.")
        setSubmittedTicketId(updatedTicket.id)
      } else {
        const submitterPrefix = submitterType === "teacher" ? "TCH" : "STU"
        const savedProfileId = localStorage.getItem("profileId")?.trim()
        const submitterId = savedProfileId
          || `${submitterPrefix}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        const currentUser = typeof window !== "undefined" ? localStorage.getItem("currentUser") : null
        const createdTicket = await createTicket({
          studentId: submitterId,
          studentName: data.studentName,
          studentEmail: currentUser || `${data.studentName.toLowerCase().replace(/\s+/g, ".")}@it-dept.com`,
          department: submitterType === "teacher" ? "IT" : "IS",
          year: submitterType === "teacher" ? "senior" : (data.year as any),
          classYear: submitterType === "teacher" ? "Teacher" : (data.classYear || ""),
          instructorName: data.instructorName,
          deviceType: data.deviceType as any,
          deviceMacAddress: data.deviceMacAddress || "",
          hostName: data.hostName,
          issueDescription: data.issueDescription || "",
          issueType: (data.issueCategory || "other") as any,
          issueCategory: (data.issueCategory || "other") as any,
          priority: data.priority || "low",
          status: "open",
          isExternal: false,
          tags: data.issueCategory === "other" && data.customIssueTitle
            ? [...(data.tags || []), data.customIssueTitle.toUpperCase()]
            : (data.tags || []),
        } as any)
        setSubmittedTicketId(createdTicket.id)
      }

      setShowSuccess(true)
      setTimeout(() => {
        onTicketCreated()
      }, 3000)
    } catch (error) {
      console.error("Failed to submit ticket:", error)
      setSubmitError(error instanceof Error ? error.message : "The ticket could not be submitted. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { number: 1, title: "Identity", icon: <User className="w-5 h-5" /> },
    { number: 2, title: "Hardware", icon: <Monitor className="w-5 h-5" /> },
    { number: 3, title: "Issue Details", icon: <Tag className="w-5 h-5" /> },
  ]

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {showSuccess && (
        <div role="status" aria-live="polite" className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300 backdrop-blur-sm bg-black/30">
          <div className="w-full max-w-lg bg-card border-2 border-green-600 rounded-3xl p-8 sm:p-12 flex flex-col items-center gap-6 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center mb-2">
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">{editingTicketId ? "Ticket updated" : "Ticket submitted"}</h3>
              <p className="text-muted-foreground mt-3 text-base sm:text-lg font-bold">
                {editingTicketId ? "Your changes were saved." : "Your support request was received and saved."}
              </p>
              {submittedTicketId && (
                <p className="mt-3 text-sm font-bold text-green-700 dark:text-green-400">Ticket ID: {submittedTicketId}</p>
              )}
            </div>
          </div>
        </div>
      )}
      {submitError && (
        <div role="alert" aria-live="assertive" className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/30 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-card border-2 border-destructive rounded-3xl p-8 text-center shadow-2xl">
            <h3 className="text-xl font-black text-destructive">TICKET WAS NOT SUBMITTED</h3>
            <p className="mt-3 text-sm text-muted-foreground break-words">{submitError}</p>
            <Button type="button" className="mt-6" onClick={() => setSubmitError("")}>Close and try again</Button>
          </div>
        </div>
      )}

      {showPermissionModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <Card className="w-full max-w-sm border-2 border-primary/20 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
            <CardHeader className="text-center pb-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                <ShieldCheck className="w-8 h-8 text-primary animate-pulse" />
              </div>
              <CardTitle className="text-xl font-bold tracking-tight">Access Required</CardTitle>
              <CardDescription className="text-sm">Device Hardware Identification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="bg-muted/50 rounded-xl p-4 space-y-3 border border-border/50">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-primary/20 rounded">
                    <Cpu className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-semibold">What we fetch</h4>
                    <p className="text-sm font-medium">Physical MAC Address</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-primary/20 rounded">
                    <Lock className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-semibold">Why we need it</h4>
                    <p className="text-sm font-medium">To uniquely identify your laptop and provide specific technical support.</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 pt-2">
              <Button onClick={confirmFetchMac} className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold text-sm">Allow & Get MAC</Button>
              <Button variant="ghost" onClick={() => setShowPermissionModal(false)} className="w-full text-xs text-muted-foreground hover:text-foreground">Enter Manually Instead</Button>
            </CardFooter>
          </Card>
        </div>
      )}

      { }
      <aside className="lg:w-80 w-full shrink-0 flex flex-col gap-6 sticky top-24">
        { }
        <div className="bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <Layers className="w-5 h-5 text-primary" />
            <h2 className="font-black text-sm uppercase tracking-[0.2em] text-muted-foreground">Progress</h2>
          </div>

          <div className="space-y-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className={cn(
                  "flex items-center gap-4 p-3 rounded-2xl transition-all duration-300",
                  currentStep === step.number ? "bg-primary/10 border-2 border-primary/20" : "opacity-50 grayscale"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-black transition-all",
                    currentStep === step.number ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  )}>
                    {currentStep > step.number ? <Check className="w-5 h-5" /> : step.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-primary/60 uppercase tracking-widest">Step {step.number}</div>
                    <div className="text-sm font-bold">{step.title}</div>
                  </div>
                </div>
                {step.number < 3 && (
                  <div className="absolute left-8 top-12 w-0.5 h-4 bg-border/50" />
                )}
              </div>
            ))}
          </div>
        </div>

        { }
        <div className="bg-primary/5 border-2 border-primary/10 rounded-3xl p-6 space-y-4 overflow-hidden relative">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
          <div className="flex items-center gap-3 relative z-10">
            <Info className="w-5 h-5 text-primary" />
            <h2 className="font-black text-sm uppercase tracking-[0.2em] text-primary">Live Summary</h2>
          </div>

          <div className="space-y-3 relative z-10">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-primary/10 pb-1">STUDENT</div>
            <p className="text-sm font-black truncate">{watchedValues.studentName || "---"}</p>

            {currentStep > 1 && (
              <>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-primary/10 pb-1 pt-2">HARDWARE</div>
                <p className="text-sm font-black">{watchedValues.deviceType}</p>
              </>
            )}

            {currentStep > 2 && (
              <>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-primary/10 pb-1 pt-2">ISSUE</div>
                <p className="text-sm font-black capitalize">{watchedValues.issueCategory}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedTags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-primary/20 text-primary rounded-md text-[10px] font-black">{tag}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

      </aside>

      { }
      <main className="flex-1 space-y-8 animate-in fade-in slide-in-from-right-12 duration-500">
        <Form {...form}>
          <div className="space-y-8">
            {/* Sticky Action Bar */}
            <div className="sticky top-[73px] lg:top-[81px] z-30 -mx-4 px-4 py-4 bg-background/80 backdrop-blur-xl border-b border-border/50 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex flex-col">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Mission Progress</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className={cn(
                          "h-1.5 w-8 rounded-full transition-all duration-500",
                          currentStep >= s ? "bg-primary" : "bg-muted"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <div className="sm:h-8 sm:w-[1px] bg-border/50 hidden sm:block" />
                <div>
                  <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Phase {currentStep}</div>
                  <div className="text-sm font-black uppercase tracking-tighter">
                    {steps[currentStep - 1].title}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 1 || loading}
                  className="h-12 px-3 sm:px-6 text-xs font-black gap-2 group disabled:opacity-30 hover:bg-muted rounded-xl"
                >
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span className="hidden sm:inline">PREVIOUS</span>
                </Button>

                <Button
                  type="button"
                  onClick={onMainAction}
                  disabled={loading}
                  aria-label={currentStep < 3 ? "Continue to next step" : (editingTicketId ? "Update ticket" : "Submit ticket")}
                  className={cn(
                    "h-12 px-4 sm:px-8 text-xs font-black whitespace-nowrap bg-primary text-white hover:bg-primary/90 rounded-xl transition-all active:scale-95 gap-2 sm:gap-3",
                    currentStep === 3 && "bg-red-600 hover:bg-red-500"
                  )}
                >
                  {currentStep < 3 ? (
                    <>
                      CONTINUE
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      {loading ? (editingTicketId ? "UPDATING..." : "SUBMITTING...") : (editingTicketId ? "UPDATE TICKET" : "SUBMIT TICKET")}
                      {!loading && <CheckCircle className="w-5 h-5" />}
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div
              className="space-y-12"
            >

              { }
              {currentStep === 1 && (
                <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
                  <div className="space-y-2">
                    <h1 className="text-5xl font-black tracking-tighter">
                      {submitterType === "teacher" ? "Teacher Information" : "Who are you?"}
                    </h1>
                    <p className="text-xl text-muted-foreground font-bold">
                      {submitterType === "teacher"
                        ? "Enter your details to submit a teacher support ticket."
                        : "Verify your identity to proceed with support."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 bg-card p-10 rounded-[2.5rem] border-2 border-border/50 relative">
                    <div className="absolute -top-3 -left-3 bg-primary text-white p-2 rounded-xl">
                      <User className="w-6 h-6" />
                    </div>
                    <FormField
                      control={form.control}
                      name="studentName"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="text-lg font-black tracking-tight">
                            {submitterType === "teacher" ? "Teacher Name" : "Full Name"}
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" className="h-16 text-xl font-bold rounded-2xl border-b-4 focus-visible:ring-0 focus-visible:border-primary transition-all bg-muted/20" {...field} />
                          </FormControl>
                          <FormMessage className="font-bold" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="instructorName"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="text-lg font-black tracking-tight">
                            {submitterType === "teacher" ? "Department / Session" : "Session Instructor"}
                          </FormLabel>
                          <Popover open={instructorOpen} onOpenChange={setInstructorOpen}>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn("w-full h-16 justify-between text-lg font-bold rounded-2xl border-b-4 bg-muted/20 group", !field.value && "text-muted-foreground")}
                                >
                                  {field.value || (submitterType === "teacher" ? "Select department..." : "Select instructor...")}
                                  <ChevronsUpDown className="ml-2 h-6 w-6 shrink-0 opacity-50 group-hover:text-primary transition-colors" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[--radix-popover-trigger-width] p-0 rounded-2xl border-2" align="start">
                              <Command className="rounded-2xl">
                                <CommandInput placeholder="Search staff..." className="h-12 font-bold" />
                                <CommandList className="max-h-80 custom-scrollbar">
                                  <CommandEmpty className="font-bold py-6 text-muted-foreground">Technician not found</CommandEmpty>
                                  {INSTRUCTORS.map((group) => (
                                    <CommandGroup key={group.label} heading={group.label} className="font-black p-2">
                                      {group.options.map((name) => (
                                        <CommandItem
                                          value={name}
                                          key={name}
                                          className="py-4 px-4 rounded-xl font-bold cursor-pointer hover:bg-primary/5"
                                          onSelect={() => {
                                            form.setValue("instructorName", name, { shouldValidate: true })
                                            setInstructorOpen(false)
                                          }}
                                        >
                                          <Check className={cn("mr-3 h-5 w-5 text-primary", name === field.value ? "opacity-100" : "opacity-0")} />
                                          {name}
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  ))}
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="font-bold" />
                        </FormItem>
                      )}
                    />

                    {submitterType === "student" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:col-span-2">

                      <FormField
                        control={form.control}
                        name="year"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="font-black text-muted-foreground tracking-widest text-xs uppercase">Grade Year</FormLabel>
                            <Select onValueChange={(val) => { field.onChange(val); setValue("classYear", "") }} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-14 font-black border-2 rounded-xl bg-card">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-xl border-2">
                                <SelectItem value="senior" className="font-black py-3">SENIOR</SelectItem>
                                <SelectItem value="wheeler" className="font-black py-3">WHEELER</SelectItem>
                                <SelectItem value="junior" className="font-black py-3">JUNIOR</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="classYear"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="font-black text-muted-foreground tracking-widest text-xs uppercase">Specific Class</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value || ""}>
                              <FormControl>
                                <SelectTrigger className="h-14 font-black border-2 rounded-xl bg-card">
                                  <SelectValue placeholder="Select..." />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-xl border-2">
                                {getClassOptions().map((opt) => (
                                  <SelectItem key={opt.value} value={opt.value} className="font-black py-3 uppercase">{opt.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                      </div>
                    )}
                  </div>
                </div>
              )}

              { }
              {currentStep === 2 && (
                <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
                  <div className="space-y-2">
                    <h1 className="text-5xl font-black tracking-tighter">Your Machine</h1>
                    <p className="text-xl text-muted-foreground font-bold">We need to identify the exact hardware you're using.</p>
                  </div>

                  <div className="space-y-10 bg-card p-10 rounded-[2.5rem] border-2 border-border/50 relative">
                    <div className="absolute -top-3 -left-3 bg-primary text-white p-2 rounded-xl">
                      <Settings className="w-6 h-6" />
                    </div>

                    <FormField
                      control={form.control}
                      name="deviceType"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <FormLabel className="text-lg font-black tracking-tight">Select Device Model</FormLabel>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                            {["HP Zbook G3", "HP Silver", "Dell Latitude"].map((device) => (
                              <div
                                key={device}
                                onClick={() => field.onChange(device)}
                                className={cn(
                                  "cursor-pointer border-3 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all duration-500 group",
                                  field.value === device
                                    ? "border-primary bg-primary/5 scale-[1.03] z-10"
                                    : "border-border hover:border-primary/30 hover:bg-muted/50"
                                )}
                              >
                                <div className={cn(
                                  "p-5 rounded-full transition-all duration-500 group-hover:rotate-12",
                                  field.value === device ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                                )}>
                                  <Monitor className="w-10 h-10" />
                                </div>
                                <span className="font-black text-lg tracking-tight">{device}</span>
                              </div>
                            ))}
                          </div>
                        </FormItem>
                      )}
                    />

                    <div className="pt-6 border-t border-border/50">
                      <FormField
                        control={form.control}
                        name="deviceMacAddress"
                        render={({ field }) => (
                          <FormItem className="space-y-4">
                            <div className="flex items-center justify-between">
                              <FormLabel className="text-lg font-black tracking-tight">Hardware ID (MAC Address)</FormLabel>
                              <button
                                type="button"
                                onClick={() => setShowMacHelper(true)}
                                className="text-xs font-black text-primary hover:underline flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full transition-all"
                              >
                                <HelpCircle className="w-4 h-4" />
                                MANUAL INSTRUCTIONS
                              </button>
                            </div>
                            <FormControl>
                              <div className="flex gap-6 items-center">
                                <Input
                                  placeholder="AA:BB:CC:DD:EE:FF"
                                  {...field}
                                  onChange={(e) => handleMacChange(e, field.onChange)}
                                  maxLength={17}
                                  className="h-20 text-4xl font-black font-mono tracking-[0.2em] uppercase border-4 text-center rounded-2xl bg-muted/20 focus-visible:ring-primary/20 transition-all flex-1"
                                />
                                <Button
                                  type="button"
                                  className="h-20 px-12 font-black bg-primary text-white hover:bg-primary/90 text-2xl border-b-8 border-primary-foreground/20 rounded-2xl transition-all active:translate-y-1 active:border-b-4 disabled:opacity-50"
                                  onClick={handleGetDeviceInfo}
                                  disabled={isFetchingInfo}
                                >
                                  {isFetchingInfo ? <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" /> : "AUTO FETCH"}
                                </Button>
                              </div>
                            </FormControl>
                            <FormDescription className="text-sm font-bold text-muted-foreground italic flex items-center gap-2">
                              <Shield className="w-4 h-4 text-green-500" /> Standard IT protocol for hardware audit and precise remote support.
                            </FormDescription>
                            <FormMessage className="font-bold" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="pt-6 border-t border-border/50">
                      <FormField
                        control={form.control}
                        name="hostName"
                        render={({ field }) => (
                          <FormItem className="space-y-4">
                            <FormLabel className="text-lg font-black tracking-tight">Host Name</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                readOnly
                                placeholder="Not fetched yet"
                                className="h-16 text-2xl font-black rounded-2xl bg-muted/40 border-2"
                              />
                            </FormControl>
                            <FormDescription className="text-sm font-bold text-muted-foreground italic">
                              Automatically detected computer name.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
              )}

              { }
              {currentStep === 3 && (
                <div className="space-y-12 animate-in fade-in zoom-in-95 duration-500">
                  <div className="space-y-2">
                    <h1 className="text-5xl font-black tracking-tighter">Issue Report</h1>
                    <p className="text-xl text-muted-foreground font-bold">Describe the exact nature of the digital malfunction.</p>
                  </div>

                  { }
                  <div className="bg-card p-10 rounded-[2.5rem] border-2 border-border/50 space-y-8 relative">
                    <div className="absolute -top-3 -left-3 bg-primary text-white p-2 rounded-xl">
                      <Sparkles className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-2xl font-black tracking-tight">Quick Assist Hub</h2>
                      <p className="text-muted-foreground font-bold">Select a preset to auto-fill common issues.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {QUICK_PICKS.map((pick) => (
                        <button
                          key={pick.label}
                          type="button"
                          onClick={() => handleQuickPick(pick)}
                          className="text-left p-6 border-3 bg-muted/20 rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all group flex gap-5 items-center "
                        >
                          <div className="p-4 bg-primary text-white rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-all">
                            {pick.icon}
                          </div>
                          <div>
                            <div className="font-black text-lg tracking-tight group-hover:text-primary transition-colors">{pick.label}</div>
                            <div className="text-xs text-muted-foreground font-bold line-clamp-1">{pick.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {deflectedIssues.length > 0 && (
                    <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900 dark:bg-blue-950/20" role="status">
                      <div className="mb-3">
                        <h2 className="font-bold text-blue-950 dark:text-blue-100">{t("deflectionTitle")}</h2>
                        <p className="mt-1 text-sm text-blue-800/75 dark:text-blue-200/70">{t("deflectionHint")}</p>
                      </div>
                      <div className="space-y-2">
                        {deflectedIssues.map((issue) => (
                          <button
                            key={issue.issue}
                            type="button"
                            onClick={() => {
                              setValue("issueDescription", issue.fixSteps.join(" "), { shouldValidate: true })
                              setValue("issueCategory", issue.category === "hardware" ? "hardware" : "software", { shouldValidate: true })
                              if (!selectedTags.includes(issue.issue)) {
                                setValue("tags", [...selectedTags, issue.issue], { shouldValidate: true })
                              }
                            }}
                            className="flex w-full items-start justify-between gap-4 rounded-xl border border-blue-100 bg-background px-4 py-3 text-start shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50 dark:border-blue-900 dark:hover:bg-blue-950/40"
                          >
                            <span>
                              <span className="block font-semibold text-foreground">{issue.issue}</span>
                              <span className="mt-1 block line-clamp-2 text-sm text-muted-foreground">{issue.fixSteps[0]}</span>
                            </span>
                            <ChevronRight className="mt-1 h-4 w-4 shrink-0 rtl:rotate-180" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  { }
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    { }
                    <div className="bg-card p-8 rounded-[2rem] border-2 border-border/50 space-y-8">
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="issueCategory"
                          render={({ field }) => (
                            <FormItem className="space-y-2">
                              <FormLabel className="text-sm font-black text-muted-foreground tracking-widest uppercase">Target Domain</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-14 text-lg font-black border-2 rounded-xl bg-muted/20">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="rounded-xl border-2">
                                  <SelectItem value="software" className="font-black py-4">SOFTWARE / OPERATING SYSTEM</SelectItem>
                                  <SelectItem value="hardware" className="font-black py-4">HARDWARE / PERIPHERAL</SelectItem>
                                  <SelectItem value="network" className="font-black py-4">NETWORK / ARCHITECTURE</SelectItem>
                                  <SelectItem value="other" className="font-black py-4">OTHER / MISC</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormItem>
                          )}
                        />

                        {watch("issueCategory") === "other" && (
                          <FormField
                            control={form.control}
                            name="customIssueTitle"
                            render={({ field }) => (
                              <FormItem className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                <FormLabel className="text-sm font-black text-muted-foreground tracking-widest uppercase">Short Problem Title (Max 4 Words)</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g. Projector Not Working"
                                    className="h-14 text-lg font-black border-2 rounded-xl bg-muted/20"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage className="font-bold" />
                              </FormItem>
                            )}
                          />
                        )}

                        <FormField
                          control={form.control}
                          name="priority"
                          render={({ field }) => (
                            <FormItem className="space-y-2">
                              <FormLabel className="text-sm font-black text-muted-foreground tracking-widest uppercase">Impact Severity</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-14 text-lg font-black border-2 rounded-xl bg-muted/20">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="rounded-xl border-2">
                                  <SelectItem value="low" className="font-black py-4">LOW (NORMAL OPERATIONS)</SelectItem>
                                  <SelectItem value="medium" className="font-black py-4">MEDIUM (IMPEDED)</SelectItem>
                                  <SelectItem value="high" className="font-black py-4 text-primary">HIGH (NON-OPERATIONAL)</SelectItem>
                                  <SelectItem value="critical" className="font-black py-4 text-red-600 dark:text-red-500">CRITICAL (SYSTEM OUTAGE)</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    { }
                    <div className="bg-card p-8 rounded-[2rem] border-2 border-border/50 space-y-6 flex flex-col">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-black text-muted-foreground tracking-widest uppercase">Global Issue Tags</Label>
                        <span className="text-[10px] bg-primary text-white font-black px-3 py-1 rounded-full">{selectedTags.length} SELECTED</span>
                      </div>

                      <div className="flex gap-2">
                        <div className="relative flex-1 group">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                          <Input
                            placeholder="Find or type a name..."
                            value={tagSearch}
                            onChange={(e) => setTagSearch(e.target.value)}
                            className="h-14 pl-12 text-base font-black border-2 rounded-xl bg-muted/20 focus-visible:ring-0 focus-visible:border-primary transition-all"
                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addNewTag(); } }}
                          />
                        </div>
                        <Button
                          type="button"
                          onClick={addNewTag}
                          disabled={!tagSearch.trim()}
                          className="h-14 px-6 bg-primary text-white font-black rounded-xl border-b-4 border-primary-foreground/20 active:translate-y-0.5 active:border-b-2 transition-all uppercase text-xs tracking-tighter"
                        >
                          <Plus className="w-5 h-5" /> Save Global
                        </Button>
                      </div>

                      <div className="flex-1 flex flex-wrap gap-2 overflow-y-auto max-h-[160px] p-3 border-2 border-dashed rounded-xl bg-muted/5 custom-scrollbar transition-all">
                        {filteredTags.map(tag => {
                          const isSelected = selectedTags.includes(tag)
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleTag(tag)}
                              className={cn(
                                "relative px-5 py-2.5 rounded-full text-xs font-black transition-all border-2",
                                isSelected
                                  ? "bg-primary border-primary text-white scale-105 z-10"
                                  : "bg-card border-border hover:border-primary hover:text-primary active:scale-95"
                              )}
                            >
                              {tag}
                              {isSelected && <div className="absolute -top-1.5 -right-1.5 bg-white text-primary rounded-full p-0.5 border border-primary"><Check className="w-2 h-2 stroke-[4]" /></div>}
                            </button>
                          )
                        })}
                        {filteredTags.length === 0 && <div className="w-full text-center py-6 text-muted-foreground text-xs font-black italic">No records. Use "Save Global" to contribute!</div>}
                      </div>
                    </div>
                  </div>

                  { }
                  <div className="bg-card p-10 rounded-[2.5rem] border-2 border-border/50 relative space-y-6">
                    <div className="absolute -top-3 -left-3 bg-primary text-white p-2 rounded-xl">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <FormField
                      control={form.control}
                      name="issueDescription"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <FormLabel className="text-2xl font-black tracking-tight">Technical Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Provide as much detail as possible. What happened? When? What steps did you take?"
                              className="min-h-[220px] text-xl font-bold border-2 rounded-3xl bg-muted/20 p-8 focus-visible:ring-primary/20 transition-all"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="font-bold" />
                        </FormItem>
                      )}
                    />

                    <div className="flex bg-yellow-50 dark:bg-yellow-500/10 border-2 border-yellow-200 dark:border-yellow-500/20 p-6 rounded-3xl gap-4 items-start">
                      <Info className="w-6 h-6 text-yellow-600 dark:text-yellow-400 shrink-0 mt-1" />
                      <p className="text-sm font-bold text-yellow-800 dark:text-yellow-200 leading-relaxed">
                        By submitting this ticket, you certify that the described problem is inhibiting your academic work and that you will be available for device inspection if called.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </Form>
      </main>

      { }
      {showMacHelper && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-in fade-in">
          <Card className="w-full max-w-lg relative animate-in slide-in-from-bottom-8 rounded-[2.5rem] border-4 border-primary/20">
            <button
              onClick={() => setShowMacHelper(false)}
              className="absolute right-8 top-8 text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-muted rounded-full"
            >
              <X className="w-8 h-8" />
            </button>
            <CardHeader className="p-10 pb-4">
              <CardTitle className="text-4xl font-black tracking-tighter uppercase">Technician Guide</CardTitle>
              <CardDescription className="text-lg font-bold">How to extract your hardware fingerprint</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-6 space-y-8">
              <div className="flex gap-6 items-center p-6 bg-muted/40 rounded-2xl border-2 border-border/50">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-black text-xl">1</div>
                <p className="text-xl font-bold leading-tight">Search for <code className="bg-black text-white px-3 py-1 rounded-md font-mono text-sm">CMD</code> in the start menu.</p>
              </div>
              <div className="flex gap-6 items-center p-6 bg-muted/40 rounded-2xl border-2 border-border/50 text-primary">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-black text-xl">2</div>
                <p className="text-xl font-bold leading-tight uppercase tracking-tighter">Enter command: <code className="bg-black text-white px-3 py-1 rounded-md font-mono text-sm ml-2">getmac /v</code></p>
              </div>
              <div className="flex gap-6 items-center p-6 bg-muted/40 rounded-2xl border-2 border-border/50">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-black text-xl">3</div>
                <p className="text-xl font-bold leading-tight">Copy the <strong>Physical Address</strong> of your Wi-Fi device.</p>
              </div>
            </CardContent>
            <CardFooter className="p-10 pt-0">
              <Button
                type="button"
                onClick={() => setShowMacHelper(false)}
                className="w-full h-16 text-2xl font-black bg-primary text-white rounded-2xl hover:scale-95 transition-all uppercase"
              >
                Acknowledged
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
