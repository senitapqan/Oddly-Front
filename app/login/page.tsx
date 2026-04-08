"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Recycle, Loader2, Eye, EyeOff, Leaf, Phone, Users } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { ApiError } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const schema = z.object({
  identifier: z.string().min(1, "Email or phone is required"),
  password: z.string().min(1, "Password is required"),
})

type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "" },
  })

  async function onSubmit(values: FormValues) {
    setLoading(true)
    try {
      await login(values.identifier, values.password)
      toast.success("Logged in successfully")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left brand panel — desktop only */}
      <div className="hidden md:flex md:w-[45%] flex-col justify-between p-12 bg-gradient-to-br from-primary via-primary/95 to-primary/80 text-primary-foreground relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/3" />

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <Recycle className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">Oddly</span>
        </div>

        {/* Main tagline */}
        <div className="relative space-y-4">
          <h2 className="text-3xl font-bold leading-snug tracking-tight">
            Turn food waste<br />into resources
          </h2>
          <p className="text-primary-foreground/75 text-base leading-relaxed">
            A marketplace connecting restaurants with local farmers to redistribute surplus food — zero waste, real impact.
          </p>
        </div>

        {/* Value props */}
        <div className="relative space-y-3">
          {[
            { icon: Leaf, text: "Free to browse all listings" },
            { icon: Phone, text: "Direct contact, no middlemen" },
            { icon: Users, text: "Trusted community of restaurants & farms" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm text-primary-foreground/80">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div
        className="flex flex-1 flex-col items-center justify-center px-6 py-10"
        style={{ background: "linear-gradient(145deg, hsl(140 25% 94%) 0%, hsl(150 20% 96%) 50%, hsl(140 15% 98%) 100%)" }}
      >
        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-2 md:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Recycle className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold">Oddly</span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="text-muted-foreground text-sm mt-1">Sign in to your Oddly account</p>
          </div>

          <div className="rounded-2xl bg-card shadow-xl border border-border/40 p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="identifier"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email or Phone</FormLabel>
                      <FormControl>
                        <Input className="rounded-xl" placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            className="rounded-xl pr-10"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="rounded-xl w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
              </form>
            </Form>
          </div>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary font-medium hover:underline">
              Register free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
