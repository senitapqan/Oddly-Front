"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { StarDisplay } from "@/components/star-rating"
import { apiGet, apiPatch, apiPost, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import type { User, UserRatingResponse } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const schema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email address").optional(),
  phone_number: z.string().min(5, "Phone is too short").max(20).optional(),
  location_url: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
})

type FormValues = z.infer<typeof schema>

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth()
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [ratingData, setRatingData] = useState<UserRatingResponse | null>(null)

  useEffect(() => {
    if (user) {
      apiGet<UserRatingResponse>(`/reviews/user/${user.id}`)
        .then(setRatingData)
        .catch(() => {})
    }
  }, [user])

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      phone_number: user?.phone_number ?? "",
      location_url: user?.location_url ?? "",
    },
  })

  async function onSubmit(values: FormValues) {
    setSaving(true)
    try {
      const updated = await apiPatch<User>("/users/me", values)
      updateUser(updated)
      toast.success("Profile updated")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to update")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    setDeleting(true)
    try {
      await apiPost("/users/me/delete")
      toast.success("Account deleted")
      logout()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to delete")
    } finally {
      setDeleting(false)
    }
  }

  if (!user) return null

  const userInitial = (user.name ?? user.email ?? "U").charAt(0).toUpperCase()
  const roleLabel = user.role === "RESTAURANT" ? "Restaurant" : "Farmer"

  return (
    <div className="max-w-2xl space-y-5">
      {/* Header card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl font-bold shadow-md">
            {userInitial}
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold truncate">{user.name ?? "Your Profile"}</h1>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <Badge variant="secondary" className="text-xs">{roleLabel}</Badge>
              {ratingData && ratingData.average_rating != null && (
                <div className="flex items-center gap-1.5">
                  <StarDisplay value={Math.round(ratingData.average_rating)} size="sm" />
                  <span className="text-xs font-semibold">{ratingData.average_rating.toFixed(1)}</span>
                  <span className="text-xs text-muted-foreground">
                    ({ratingData.total_reviews})
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit form */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Personal Information</CardTitle>
          <CardDescription>Update your account details</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input className="rounded-xl" {...field} />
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
                      <Input className="rounded-xl" type="email" {...field} />
                    </FormControl>
                    <FormDescription>Changing your email will require re-verification.</FormDescription>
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
                      <Input className="rounded-xl" type="tel" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location URL</FormLabel>
                    <FormControl>
                      <Input
                        className="rounded-xl"
                        placeholder="Google Maps or 2GIS link to your location"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="sm" disabled={saving} className="rounded-xl">
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/40">
        <CardHeader className="bg-destructive/5 border-b border-destructive/20 rounded-t-lg pb-3">
          <CardTitle className="text-sm text-destructive">Danger Zone</CardTitle>
          <CardDescription className="text-xs">
            Permanently delete your account and all associated data
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">Delete Account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. Your account and data will be permanently deleted.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Delete Account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}
