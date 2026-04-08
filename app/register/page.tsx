"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Recycle, Loader2, Eye, EyeOff, UtensilsCrossed, Tractor, Leaf, Phone, Users } from "lucide-react"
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

const schema = z
  .object({
    name: z.string().optional(),
    email: z.string().email("Invalid email address"),
    phone_number: z.string().min(5, "Phone is too short").max(20, "Phone is too long"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/\d/, "Must contain at least one digit"),
    confirm_password: z.string().min(1, "Please confirm your password"),
    role: z.enum(["RESTAURANT", "FARMER"], {
      required_error: "Please select a role",
    }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  })

type FormValues = z.infer<typeof schema>

export default function RegisterPage() {
  const { register } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone_number: "",
      password: "",
      confirm_password: "",
      role: undefined,
    },
  })

  const pwd = form.watch("password")
  const selectedRole = form.watch("role")

  const strengthChecks = [
    { label: "8+ characters", met: pwd.length >= 8 },
    { label: "Uppercase letter", met: /[A-Z]/.test(pwd) },
    { label: "One digit", met: /\d/.test(pwd) },
  ]

  async function onSubmit(values: FormValues) {
    setLoading(true)
    try {
      const { confirm_password, ...registerData } = values
      await register(registerData)
      toast.success("Account created successfully")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left brand panel — desktop only */}
      <div className="hidden md:flex md:w-[40%] flex-col justify-between p-12 bg-gradient-to-br from-primary via-primary/95 to-primary/80 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/3" />

        <div className="relative flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <Recycle className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">Oddly</span>
        </div>

        <div className="relative space-y-4">
          <h2 className="text-3xl font-bold leading-snug tracking-tight">
            Join the circular<br />food economy
          </h2>
          <p className="text-primary-foreground/75 text-base leading-relaxed">
            Restaurants reduce waste costs. Farmers get affordable feed. Everyone wins.
          </p>
        </div>

        <div className="relative space-y-3">
          {[
            { icon: Leaf, text: "Zero cost for farmers" },
            { icon: Phone, text: "Direct contact, no middlemen" },
            { icon: Users, text: "Growing community" },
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

        <div className="w-full max-w-md">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Create an account</h1>
            <p className="text-muted-foreground text-sm mt-1">Join Oddly and start reducing food waste</p>
          </div>

          <div className="rounded-2xl bg-card shadow-xl border border-border/40 p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Name{" "}
                        <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input className="rounded-xl" placeholder="Your name or business name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input className="rounded-xl" type="email" placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input className="rounded-xl" type="tel" placeholder="+7 / +380..." {...field} />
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
                            placeholder="Min 8 chars, uppercase + digit"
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
                      {pwd.length > 0 && (
                        <div className="flex items-center gap-3 pt-1">
                          {strengthChecks.map((check) => (
                            <span
                              key={check.label}
                              className={`flex items-center gap-1 text-xs transition-colors ${
                                check.met ? "text-primary" : "text-muted-foreground"
                              }`}
                            >
                              <span
                                className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
                                  check.met ? "bg-primary" : "bg-muted-foreground/40"
                                }`}
                              />
                              {check.label}
                            </span>
                          ))}
                        </div>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirm_password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            className="rounded-xl pr-10"
                            type={showConfirm ? "text" : "password"}
                            placeholder="Repeat your password"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label={showConfirm ? "Hide password" : "Show password"}
                          >
                            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Role selector — visual cards */}
                <FormField
                  control={form.control}
                  name="role"
                  render={() => (
                    <FormItem>
                      <FormLabel>I am a…</FormLabel>
                      <div className="grid grid-cols-2 gap-3 mt-1">
                        {([
                          {
                            value: "RESTAURANT" as const,
                            icon: UtensilsCrossed,
                            title: "Restaurant",
                            subtitle: "I offer surplus food",
                          },
                          {
                            value: "FARMER" as const,
                            icon: Tractor,
                            title: "Farmer",
                            subtitle: "I pick up surplus food",
                          },
                        ] as const).map((opt) => {
                          const Icon = opt.icon
                          const active = selectedRole === opt.value
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                form.setValue("role", opt.value)
                                form.trigger("role")
                              }}
                              className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-all ${
                                active
                                  ? "border-primary bg-primary/5 text-primary"
                                  : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              <Icon className="h-6 w-6" />
                              <div>
                                <p className="text-sm font-semibold">{opt.title}</p>
                                <p className="text-xs mt-0.5 leading-tight">{opt.subtitle}</p>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="rounded-xl w-full mt-1" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create Account
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  We'll send a 6-digit code to your email to verify your account.
                </p>
              </form>
            </Form>
          </div>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
