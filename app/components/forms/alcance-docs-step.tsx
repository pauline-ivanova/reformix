'use client';

import type { Ref, RefObject } from 'react';

export function AlcanceDocsStep({
  hint,
  files,
  fileError,
  fileInputRef,
  onFilesSelected,
  onRemove,
}: {
  hint: string;
  files: File[];
  fileError: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFilesSelected: (list: FileList | null) => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-brand-text-body">{hint}</p>
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={fileInputRef as Ref<HTMLInputElement>}
          type="file"
          multiple
          className="sr-only"
          accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif"
          onChange={(e) => {
            onFilesSelected(e.target.files);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-brand-text-heading hover:bg-gray-50"
          onClick={() => fileInputRef.current?.click()}
        >
          Elegir archivos
        </button>
        <span className="text-sm text-brand-text-body">
          {files.length === 0
            ? 'Ningún archivo seleccionado'
            : `${files.length} archivo${files.length === 1 ? '' : 's'}`}
        </span>
      </div>
      {fileError && <p className="text-sm text-red-600">{fileError}</p>}
      {files.length > 0 && (
        <ul className="text-sm space-y-1">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex justify-between gap-2 border border-gray-200 rounded px-3 py-2"
            >
              <span>
                Adjuntado · {f.name} ({Math.round(f.size / 1024)} KB)
              </span>
              <button
                type="button"
                className="text-brand-accent underline"
                onClick={() => onRemove(i)}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}