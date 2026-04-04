"use client"

import { useState, useRef } from "react"
import { toast } from "sonner"
import { Upload, X, Loader2, ImageIcon } from "lucide-react"
import { apiUploadFiles, ApiError } from "@/lib/api"

interface PhotoUploadProps {
  photos: string[]
  onChange: (photos: string[]) => void
  maxFiles?: number
}

export function PhotoUpload({
  photos,
  onChange,
  maxFiles = 5,
}: PhotoUploadProps) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return

    const remaining = maxFiles - photos.length
    if (remaining <= 0) {
      toast.error(`Maximum ${maxFiles} photos allowed`)
      return
    }

    const toUpload: File[] = []
    for (const file of Array.from(files).slice(0, remaining)) {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image`)
        continue
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds 5MB limit`)
        continue
      }
      toUpload.push(file)
    }

    if (toUpload.length === 0) return

    setUploading(true)
    try {
      const res = await apiUploadFiles<{ urls: string[] }>("/uploads", toUpload)
      onChange([...photos, ...res.urls])
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.detail : "Failed to upload photos",
      )
    } finally {
      setUploading(false)
    }

    if (inputRef.current) inputRef.current.value = ""
  }

  function removePhoto(index: number) {
    onChange(photos.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {photos.map((url, i) => (
          <div
            key={i}
            className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
          >
            <img
              src={url}
              alt=""
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => removePhoto(i)}
              className="absolute top-1 right-1 rounded-full bg-black/50 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        {photos.length < maxFiles && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <>
                <Upload className="h-6 w-6" />
                <span className="text-xs">Upload</span>
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {photos.length === 0 && (
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <ImageIcon className="h-3.5 w-3.5" />
          Upload up to {maxFiles} photos (max 5MB each)
        </p>
      )}
    </div>
  )
}
