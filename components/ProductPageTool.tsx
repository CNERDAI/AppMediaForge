import React, { useEffect, useId, useRef, useState } from 'react';
import { PRODUCT_PAGE_PRESETS, renderProductPageImage } from '../utils/productPage';
import { Button } from './Button';

type PreviewResult = { file: File; presetId: string } & (
  { url: string; error?: never } | { error: string; url?: never }
);

export const ProductPageTool: React.FC<{ projectName: string }> = ({ projectName }) => {
  const [preset, setPreset] = useState(PRODUCT_PAGE_PRESETS[0]);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<PreviewResult | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const placementId = useId();

  useEffect(() => {
    if (!file) return;
    const selection = { file, presetId: preset.id };
    const supportedType = file.type === 'image/png' || file.type === 'image/jpeg';
    const matchingExtension = !file.type && /\.(png|jpe?g)$/i.test(file.name);
    if (!supportedType && !matchingExtension) {
      setResult({ ...selection, error: 'Choose a PNG or JPG image.' });
      return;
    }

    let cancelled = false;
    let previewUrl: string | undefined;
    renderProductPageImage(file, preset).then(blob => {
      if (cancelled) return;
      previewUrl = URL.createObjectURL(blob);
      setResult({ ...selection, url: previewUrl });
    }).catch(() => {
      if (!cancelled) setResult({ ...selection, error: 'Could not prepare this image. Try a different PNG or JPG.' });
    });

    return () => {
      cancelled = true;
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [file, preset]);

  const preview = result && result.file === file && result.presetId === preset.id ? result : null;
  const { width, height, safeArea } = preset;
  const downloadName = `${projectName}_${preset.id}_${width}x${height}.png`;

  return (
    <section className="max-w-4xl space-y-6 p-5 sm:p-8" aria-label="Product Page Assets">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Product Page Assets</h2>
        <p className="mt-1 text-sm text-slate-600">Prepare artwork for App Store Connect’s Header and Search Results.</p>
      </div>

      <div>
        <label htmlFor={placementId} className="mb-1 block text-sm font-medium text-slate-700">Placement</label>
        <select
          id={placementId}
          value={preset.id}
          onChange={event => {
            const nextPreset = PRODUCT_PAGE_PRESETS.find(option => option.id === event.target.value);
            if (nextPreset) setPreset(nextPreset);
          }}
          className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          {PRODUCT_PAGE_PRESETS.map(option => (
            <option key={option.id} value={option.id}>
              {option.name} · {option.width} × {option.height}
            </option>
          ))}
        </select>
        {preset.id === 'universal' && <p className="mt-1 text-sm text-slate-600">Use this image for both placements.</p>}
      </div>

      <div
        className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4"
        onDragOver={event => event.preventDefault()}
        onDrop={event => {
          event.preventDefault();
          const droppedFile = event.dataTransfer.files[0];
          if (droppedFile) setFile(droppedFile);
        }}
      >
        <input
          ref={fileInput}
          type="file"
          accept="image/png, image/jpeg"
          hidden
          onChange={event => {
            const selectedFile = event.target.files?.[0];
            if (selectedFile) setFile(selectedFile);
            event.target.value = '';
          }}
        />
        <Button variant="secondary" onClick={() => fileInput.current?.click()}>Choose image</Button>
        {file && <Button variant="ghost" onClick={() => { setFile(null); setResult(null); }}>Remove</Button>}
        <p className="basis-full min-w-0 break-words text-sm text-slate-600">{file?.name ?? 'Or drop a PNG or JPG here.'}</p>
      </div>

      {file && !preview && <p role="status" className="text-sm text-slate-600">Preparing preview…</p>}
      {preview?.error && <p role="alert" className="text-sm text-red-700">{preview.error}</p>}
      {preview?.url && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-medium text-slate-900">Output Preview · {width} × {height}</h3>
            <a
              href={preview.url}
              download={downloadName}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Download PNG
            </a>
          </div>
          <figure>
            <div className="relative overflow-hidden rounded-lg">
              <img src={preview.url} width={width} height={height} alt="Cropped artwork preview" className="block h-auto w-full" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute border-2 border-dashed border-white shadow-[0_0_0_1px_rgba(0,0,0,0.65)]"
                style={{
                  left: `${safeArea.x / width * 100}%`,
                  top: `${safeArea.y / height * 100}%`,
                  width: `${safeArea.width / width * 100}%`,
                  height: `${safeArea.height / height * 100}%`
                }}
              />
            </div>
            <figcaption className="mt-2 text-sm text-slate-600">
              Keep important artwork inside the dashed safe area. The guide is visible only in this preview.
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};
