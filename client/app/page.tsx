"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Wrench, ArrowRight } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  // Load saved credentials on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail")
    const savedPassword = localStorage.getItem("rememberedPassword")
    const savedRememberMe = localStorage.getItem("rememberMe") === "true"

    if (savedRememberMe && savedEmail && savedPassword) {
      setEmail(savedEmail)
      setPassword(savedPassword)
      setRememberMe(true)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Save or clear credentials based on Remember Me
    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email)
      localStorage.setItem("rememberedPassword", password)
      localStorage.setItem("rememberMe", "true")
    } else {
      localStorage.removeItem("rememberedEmail")
      localStorage.removeItem("rememberedPassword")
      localStorage.removeItem("rememberMe")
    }

    setTimeout(() => {
      if (email === "student@it.com" && password === "student123") {
        localStorage.setItem("currentUser", email)
        window.location.href = `/student?email=${encodeURIComponent(email)}`
      } else if (email === "it@it.com" && password === "it123") {
        localStorage.setItem("currentUser", email)
        window.location.href = `/it?user=admin`
      } else if (email === "reviewer@it.com" && password === "reviewer123") {
        localStorage.setItem("currentUser", email)
        window.location.href = `/admin/approval`
      } else {
        setError("Invalid email or password")
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ModeToggle />
      </div>
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white mb-6 shadow-inner overflow-hidden border-2 border-primary/20">
            <img src="/ElSewedy Logo.png" alt="ElSewedy Logo" className="w-full h-full object-contain p-2" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground mb-2">IT PORTAL</h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Device Repair Management</p>
        </div>

        <Card className="border-2 border-border shadow-2xl bg-card overflow-hidden rounded-3xl">
          <div className="h-2 bg-primary w-full" />
          <CardContent className="pt-10 pb-10 px-10">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-modern border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-modern border-2 focus:border-primary"
                />
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className="border-2 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label
                  htmlFor="remember"
                  className="text-sm font-medium text-muted-foreground cursor-pointer select-none"
                >
                  Remember me
                </label>
              </div>

              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-xl border border-destructive/20 animate-bounce-in text-center font-semibold">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 mt-4"
                disabled={loading}
              >
                {loading ? (
                  <div className="w-6 h-6 border-3 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    SIGN IN
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { role: "Student", email: "student@it.com", pass: "student123" },
            { role: "IT Staff", email: "it@it.com", pass: "it123" },
            { role: "Reviewer", email: "reviewer@it.com", pass: "reviewer123" },
          ].map((cred) => (
            <div key={cred.role} className="p-3 bg-muted/30 rounded-2xl border border-border/50 text-center">
              <p className="text-[10px] font-bold text-primary uppercase mb-1">{cred.role}</p>
              <p className="text-[9px] text-muted-foreground truncate">{cred.email}</p>
              <p className="text-[9px] font-mono text-foreground mt-0.5">{cred.pass}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
