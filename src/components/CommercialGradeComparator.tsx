// src/components/CommercialGradeComparator.tsx
'use client';

/**
 * Commercial grade TDS comparison is hidden until primary manufacturer
 * technical datasheets are independently checked.
 */
export function CommercialGradeComparator() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-sm text-slate-600">
      Commercial resin grade comparison is temporarily unavailable while primary datasheets are being checked.
    </div>
  );
}
