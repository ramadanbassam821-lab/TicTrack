import type { CommonIssue } from "@/components/student/common-issues"

let commonIssuesList: CommonIssue[] = []

const DEFAULT_ISSUES: CommonIssue[] = [
  {
    id: "wifi-001",
    issue: "Wi-Fi Not Connecting",
    category: "software",
    createdAt: 1700000000000,
    fixSteps: [
      "Check if Wi-Fi is enabled on your device",
      "Restart your Wi-Fi adapter (turn off and on)",
      "Forget the network and reconnect",
      "Update network drivers from Device Manager",
      "Reset network settings: Run 'ipconfig /release' and 'ipconfig /renew' in Command Prompt",
      "If still not working, restart your device",
    ],
  },
  {
    id: "power-001",
    issue: "Laptop Won't Turn On",
    category: "hardware",
    createdAt: 1700000000001,
    fixSteps: [
      "Check if the power adapter is properly connected",
      "Try a different power outlet",
      "Remove the battery (if removable) and try powering on with adapter only",
      "Hold the power button for 30 seconds to reset power",
      "Check for any LED indicators on the device",
      "If no response, the battery or power board may need replacement",
    ],
  },
  {
    id: "display-001",
    issue: "Screen Stays Black",
    category: "hardware",
    createdAt: 1700000000002,
    fixSteps: [
      "Check if the device is actually on (listen for fan sounds)",
      "Try connecting to an external monitor",
      "Adjust screen brightness (may be turned all the way down)",
      "Press Windows + P to check display settings",
      "Restart the device",
      "If external monitor works, the screen or display cable may be faulty",
    ],
  },
  {
    id: "keyboard-001",
    issue: "Keyboard Keys Not Responding",
    category: "hardware",
    createdAt: 1700000000003,
    fixSteps: [
      "Restart your device",
      "Check if specific keys or all keys are affected",
      "Update keyboard drivers from Device Manager",
      "Run Windows Troubleshooter for keyboard",
      "Check for physical damage or debris under keys",
      "Try an external keyboard to test if it's hardware or software",
    ],
  },
  {
    id: "software-001",
    issue: "Software Crashes Frequently",
    category: "software",
    createdAt: 1700000000004,
    fixSteps: [
      "Close all running applications",
      "Update Windows and all software to latest versions",
      "Run Windows Memory Diagnostic tool",
      "Check Task Manager for high CPU/memory usage",
      "Uninstall recently installed software that may be causing conflicts",
      "Run System File Checker: 'sfc /scannow' in Command Prompt as Administrator",
      "If issue persists, backup data and perform a clean reinstall",
    ],
  },
  {
    id: "perf-001",
    issue: "Slow Performance",
    category: "software",
    createdAt: 1700000000005,
    fixSteps: [
      "Close unnecessary programs running in background",
      "Check available disk space (need at least 10% free)",
      "Run Disk Cleanup to remove temporary files",
      "Disable startup programs you don't need",
      "Scan for malware and viruses",
      "Defragment hard drive (if using HDD, not SSD)",
      "Check Task Manager for programs using excessive resources",
      "Consider upgrading RAM if consistently slow",
    ],
  },
  {
    id: "audio-001",
    issue: "No Sound/Audio",
    category: "hardware",
    createdAt: 1700000000006,
    fixSteps: [
      "Check if volume is muted or turned down",
      "Verify audio output device is selected correctly",
      "Test with headphones to isolate speaker issue",
      "Update audio drivers from Device Manager",
      "Run Windows Audio Troubleshooter",
      "Check audio settings in Windows Sound settings",
      "Restart Windows Audio service",
    ],
  },
  {
    id: "touch-001",
    issue: "Touchpad Not Working",
    category: "hardware",
    createdAt: 1700000000007,
    fixSteps: [
      "Check if touchpad is disabled (usually Fn + F key)",
      "Restart your device",
      "Update touchpad drivers from manufacturer website",
      "Check touchpad settings in Windows Settings",
      "Clean the touchpad surface",
      "Try an external mouse to verify if it's hardware issue",
    ],
  },
  {
    id: "battery-001",
    issue: "Battery Not Charging",
    category: "hardware",
    createdAt: 1700000000008,
    fixSteps: [
      "Check if the charging cable is properly connected",
      "Try a different power outlet",
      "Inspect the charging port for debris or damage",
      "Try a different charging adapter if available",
      "Check battery health in Windows Battery settings",
      "Remove battery (if removable) and reinsert it",
      "Update BIOS/UEFI firmware from manufacturer website",
      "If battery is swollen or damaged, stop using immediately and contact IT",
    ],
  },
  {
    id: "bsod-001",
    issue: "Blue Screen of Death (BSOD)",
    category: "software",
    createdAt: 1700000000009,
    fixSteps: [
      "Note the error code displayed on the blue screen",
      "Restart your device and see if the issue persists",
      "Check for Windows updates and install them",
      "Update all device drivers, especially graphics and chipset drivers",
      "Run Windows Memory Diagnostic tool",
      "Check disk for errors: Run 'chkdsk C: /f' in Command Prompt as Administrator",
      "Run System File Checker: 'sfc /scannow' in Command Prompt as Administrator",
      "Check Event Viewer for specific error details",
      "If issue continues, backup data and perform a system restore or clean reinstall",
    ],
  },
]

const initializeIssues = () => {
  if (typeof window === "undefined") {
    return
  }

  const stored = localStorage.getItem("commonIssues")
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      commonIssuesList = parsed
      return
    } catch (e) {
      console.error("Error parsing stored common issues:", e)
    }
  }

  commonIssuesList = DEFAULT_ISSUES
  saveIssues()
}

const saveIssues = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("commonIssues", JSON.stringify(commonIssuesList))
  }
}

export function getCommonIssues(): CommonIssue[] {
  initializeIssues()
  return [...commonIssuesList].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}

export function addCommonIssue(issue: CommonIssue): void {
  initializeIssues()
  commonIssuesList.push(issue)
  saveIssues()
}

export function deleteCommonIssueById(id: string): void {
  initializeIssues()
  commonIssuesList = commonIssuesList.filter(issue => issue.id !== id)
  saveIssues()
}

export function updateCommonIssueById(id: string, updatedIssue: CommonIssue): void {
  initializeIssues()
  const index = commonIssuesList.findIndex(issue => issue.id === id)
  if (index !== -1) {
    commonIssuesList[index] = updatedIssue
    saveIssues()
  }
}

