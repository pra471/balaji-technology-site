import { AlertCircle, Upload } from 'lucide-react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

interface BaseFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
}

function getDescribedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

function FieldLabel({
  htmlFor,
  label,
  required,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink-900">
      {label}{' '}
      {required ? (
        <span className="text-danger-700" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="font-normal text-ink-500">(optional)</span>
      )}
    </label>
  );
}

function FieldFeedback({
  id,
  hint,
  error,
}: {
  id: string;
  hint?: string;
  error?: string;
}) {
  return (
    <>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-sm text-danger-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </>
  );
}

const inputBaseClass =
  'mt-1.5 block w-full max-w-full min-w-0 rounded-lg border bg-white px-3 text-base text-ink-900 transition-colors duration-150 placeholder:text-ink-500 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy-600';

function getControlBorder(error?: string): string {
  return error ? 'border-danger-700' : 'border-ink-300';
}

export interface TextFieldProps
  extends BaseFieldProps,
    Omit<ComponentPropsWithRef<'input'>, 'id' | 'className'> {
  type?: 'text' | 'email' | 'tel' | 'url';
}

export function TextField({
  id,
  label,
  required,
  hint,
  error,
  className,
  type = 'text',
  ...props
}: TextFieldProps) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        type={type}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, hint, error)}
        className={`${inputBaseClass} min-h-12 ${getControlBorder(error)}`}
        {...props}
      />
      {error ? <FieldFeedback id={id} error={error} /> : null}
    </div>
  );
}

export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

export interface SelectFieldProps
  extends BaseFieldProps,
    Omit<ComponentPropsWithRef<'select'>, 'id' | 'className'> {
  options: readonly SelectOption[];
  placeholder?: string;
}

export function SelectField({
  id,
  label,
  required,
  hint,
  error,
  options,
  placeholder,
  className,
  ...props
}: SelectFieldProps) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
      <select
        id={id}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, hint, error)}
        className={`${inputBaseClass} min-h-12 ${getControlBorder(error)}`}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <FieldFeedback id={id} error={error} /> : null}
    </div>
  );
}

export interface TextareaFieldProps
  extends BaseFieldProps,
    Omit<ComponentPropsWithRef<'textarea'>, 'id' | 'className'> {
  footerNote?: ReactNode;
}

export function TextareaField({
  id,
  label,
  required,
  hint,
  error,
  footerNote,
  rows = 5,
  className,
  ...props
}: TextareaFieldProps) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(id, hint, error)}
        className={`${inputBaseClass} min-h-[120px] py-2.5 ${getControlBorder(error)}`}
        {...props}
      />
      <div className="mt-1 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">{error ? <FieldFeedback id={id} error={error} /> : null}</div>
        {footerNote ? <div className="shrink-0 text-xs text-ink-500">{footerNote}</div> : null}
      </div>
    </div>
  );
}

export interface FileFieldProps
  extends BaseFieldProps,
    Omit<ComponentPropsWithRef<'input'>, 'id' | 'type' | 'className'> {
  selectedFile?: { name: string; sizeBytes: number } | null;
  acceptDescription?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileField({
  id,
  label,
  required,
  hint,
  error,
  selectedFile,
  acceptDescription = 'PDF, PPTX or PPT, up to 4 MB',
  className,
  ...props
}: FileFieldProps) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-500">
          {hint}
        </p>
      ) : null}
      <div
        className={`relative mt-1.5 rounded-xl border-2 border-dashed bg-white p-6 text-center transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-navy-600 ${
          error ? 'border-danger-700' : 'border-ink-300 hover:border-navy-600'
        }`}
      >
        <input
          id={id}
          type="file"
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={getDescribedBy(id, hint, error)}
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
          {...props}
        />
        <div className="pointer-events-none flex flex-col items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <Upload className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-sm">
            <span className="inline-flex min-h-9 items-center rounded-lg border border-ink-300 bg-white px-3 font-semibold text-navy-900">
              Choose file
            </span>
            <span className="text-ink-600">or drag it here</span>
          </div>
          <p className="text-xs text-ink-500">{acceptDescription}</p>
          {selectedFile ? (
            <p className="mt-1 rounded-md bg-ink-50 px-3 py-1.5 text-sm font-medium text-ink-900">
              {selectedFile.name} ({formatFileSize(selectedFile.sizeBytes)})
            </p>
          ) : null}
        </div>
      </div>
      {error ? <FieldFeedback id={id} error={error} /> : null}
    </div>
  );
}

export interface CheckboxFieldProps
  extends Omit<ComponentPropsWithRef<'input'>, 'id' | 'type' | 'className'> {
  id: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
  className?: string;
}

export function CheckboxField({
  id,
  label,
  required,
  error,
  className,
  ...props
}: CheckboxFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-sm text-ink-700"
      >
        <input
          id={id}
          type="checkbox"
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink-300 text-navy-900 accent-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
          {...props}
        />
        <span className="leading-relaxed">
          {label}
          {required ? (
            <span className="ml-1 text-danger-700" aria-hidden="true">
              *
            </span>
          ) : null}
        </span>
      </label>
      {error ? <FieldFeedback id={id} error={error} /> : null}
    </div>
  );
}
