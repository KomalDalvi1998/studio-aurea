import { useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const TEN_YEARS = 315_360_000;

/** Uploads to the private site-images bucket and returns a long-lived signed URL. */
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Only image files are allowed");
  if (file.size > 8 * 1024 * 1024) throw new Error("Images must be under 8MB");

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("site-images").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(error.message);

  const { data, error: signError } = await supabase.storage
    .from("site-images")
    .createSignedUrl(path, TEN_YEARS);
  if (signError || !data) throw new Error(signError?.message ?? "Could not create image URL");
  return data.signedUrl;
}

export function ImageUploader({
  value,
  onChange,
  label = "Image",
  id,
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  id: string;
}) {
  const [uploading, setUploading] = useState(false);

  return (
    <div>
      <span className="eyebrow mb-2 block">{label}</span>
      <div className="flex items-start gap-4">
        <div className="relative h-24 w-32 shrink-0 overflow-hidden border border-border/70 bg-cream">
          {value ? (
            <>
              <img src={value} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label="Remove image"
                className="absolute top-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-background/90 text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span className="grid h-full w-full place-items-center text-muted-foreground">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <label
            htmlFor={id}
            className="inline-flex h-10 cursor-pointer items-center gap-2 border border-border px-4 text-xs transition-colors hover:border-gold"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            {uploading ? "Uploading…" : "Upload image"}
          </label>
          <input
            id={id}
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={uploading}
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              setUploading(true);
              try {
                onChange(await uploadImage(file));
                toast.success("Image uploaded");
              } catch (error) {
                toast.error("Upload failed", {
                  description: error instanceof Error ? error.message : "Please try again.",
                });
              } finally {
                setUploading(false);
              }
            }}
          />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="…or paste an image URL"
            className="mt-2 h-10 w-full rounded-sm border border-input bg-card px-3 text-xs outline-none focus-visible:border-gold"
          />
        </div>
      </div>
    </div>
  );
}
