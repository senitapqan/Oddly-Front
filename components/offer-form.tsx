"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { apiPost, apiPatch, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth-context"
import type { Offer } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { PhotoUpload } from "@/components/photo-upload"

const schema = z.object({
  description: z.string().min(5, "Description must be at least 5 characters"),
  location_url: z.string().url("Must be a valid URL").or(z.literal("")),
  pickup_from: z.string().min(1, "Pickup start is required"),
  pickup_to: z.string().min(1, "Pickup end is required"),
}).refine(
  (data) => !data.pickup_from || !data.pickup_to || new Date(data.pickup_to) > new Date(data.pickup_from),
  { message: "Pickup end must be after pickup start", path: ["pickup_to"] },
)

type FormValues = z.infer<typeof schema>

interface OfferFormProps {
  offer?: Offer
}

function toLocalDatetime(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function OfferForm({ offer }: OfferFormProps) {
  const router = useRouter()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [photos, setPhotos] = useState<string[]>(offer?.photos ?? [])

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      description: offer?.description ?? "",
      location_url: offer?.location_url ?? user?.location_url ?? "",
      pickup_from: offer?.pickup_from ? toLocalDatetime(offer.pickup_from) : "",
      pickup_to: offer?.pickup_to ? toLocalDatetime(offer.pickup_to) : "",
    },
  })

  async function onSubmit(values: FormValues) {
    setLoading(true)
    try {
      const body = {
        ...values,
        pickup_from: new Date(values.pickup_from).toISOString(),
        pickup_to: new Date(values.pickup_to).toISOString(),
        photos,
      }

      if (offer) {
        await apiPatch(`/offers/${offer.id}`, body)
        toast.success("Offer updated")
      } else {
        await apiPost("/offers", body)
        toast.success("Offer created")
      }
      router.push("/dashboard/offers")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Failed to save offer")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  className="rounded-xl"
                  placeholder="Describe the surplus food (type, quantity, condition...)"
                  rows={4}
                  {...field}
                />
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
                  placeholder="https://maps.google.com/..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="pickup_from"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pickup From</FormLabel>
                <FormControl>
                  <Input className="rounded-xl" type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pickup_to"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pickup To</FormLabel>
                <FormControl>
                  <Input className="rounded-xl" type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Photos</label>
          <div className="mt-2">
            <PhotoUpload photos={photos} onChange={setPhotos} />
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" className="rounded-xl" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {offer ? "Update Offer" : "Create Offer"}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
