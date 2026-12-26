"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiImage, FiX, FiUploadCloud } from "react-icons/fi";

interface MediaItem {
  src: string;
  alt: string;
  publicId?: string;
}

interface ProjectFormMediaProps {
  media: MediaItem[];
  setMedia: (media: MediaItem[]) => void;
}

const styles = {
  label: "block text-xs font-bold tracking-[0.15em] uppercase text-secondary-dark mb-2",
  dropzone: "border-2 border-dashed border-secondary-dark/30 rounded-lg p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-accent/50 transition-colors duration-200",
  dropzoneActive: "border-accent bg-accent/5",
  grid: "grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4",
  thumbnail: "relative aspect-square rounded-md overflow-hidden bg-secondary-dark/10",
  removeButton: "tap-target absolute top-2.5 right-2.5 bg-primary/80 hover:bg-primary rounded-full p-1.5 transition-colors cursor-pointer",
};

export default function ProjectFormMedia({ media, setMedia }: ProjectFormMediaProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Upload failed");
    return res.json();
  };

  const handleFiles = async (files: FileList | File[]) => {
    setUploading(true);
    setError("");
    const newMedia: MediaItem[] = [];
    const failed: string[] = [];

    for (const file of Array.from(files)) {
      try {
        const result = await uploadFile(file);
        newMedia.push({
          src: result.url,
          alt: file.name.replace(/\.[^/.]+$/, ""),
          publicId: result.publicId,
        });
      } catch (err) {
        console.error("Failed to upload:", file.name, err);
        failed.push(file.name);
      }
    }

    setMedia([...media, ...newMedia]);
    if (failed.length > 0) {
      setError(`Could not upload ${failed.join(", ")}. Please try again.`);
    }
    setUploading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const removeMedia = (index: number) => {
    setMedia(media.filter((_, i) => i !== index));
  };

  return (
    <div>
      <span id="project-media-label" className={styles.label}>Gallery Images</span>

      <div
        role="button"
        tabIndex={0}
        aria-labelledby="project-media-label"
        aria-busy={uploading}
        className={`${styles.dropzone} ${dragActive ? styles.dropzoneActive : ""}`}
        onClick={openFilePicker}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openFilePicker();
          }
        }}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        {uploading ? (
          <FiUploadCloud size={24} className="text-accent animate-pulse" aria-hidden />
        ) : (
          <FiImage size={24} className="text-secondary-dark" aria-hidden />
        )}
        <p className="text-secondary-dark text-xs font-bold tracking-wider uppercase">
          {uploading ? "Uploading..." : "Drag frames here or click to browse"}
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,.gif"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
        className="hidden"
      />

      {error && (
        <p role="alert" className="text-red-400 text-sm mt-2">{error}</p>
      )}

      {media.length > 0 && (
        <div className={styles.grid}>
          {media.map((item, index) => (
            <div key={index} className={styles.thumbnail}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeMedia(index)}
                aria-label={`Remove ${item.alt || `image ${index + 1}`}`}
                className={styles.removeButton}
              >
                <FiX size={14} className="text-secondary" aria-hidden />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
