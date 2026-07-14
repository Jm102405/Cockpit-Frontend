import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2 } from 'lucide-react';
export function MobileCompanion() {
  const [submitted, setSubmitted] = useState(false);
  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Upload Complete
        </h2>
        <p className="text-slate-500 mb-8">
          Your photos have been sent for approval.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="w-full max-w-sm bg-white border border-slate-200 text-slate-700 py-3.5 rounded-xl font-medium">
          
          Upload More
        </button>
      </div>);

  }
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <h1 className="text-lg font-semibold text-slate-900">
          Contractor Upload
        </h1>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6">
        <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 active:bg-slate-50 transition-colors cursor-pointer">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
            <Camera className="w-7 h-7" />
          </div>
          <p className="text-base font-medium text-slate-900">
            Tap to take photo
          </p>
          <p className="text-sm text-slate-500">or choose from library</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Property
            </label>
            <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none">
              <option value="">Select property...</option>
              <option value="1">123 Main St</option>
              <option value="2">456 Oak Ave</option>
              <option value="3">789 Pine Rd</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Task / Phase
            </label>
            <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none">
              <option value="">Select task...</option>
              <option value="demo">Demolition</option>
              <option value="framing">Framing</option>
              <option value="plumbing">Plumbing Rough-in</option>
              <option value="electrical">Electrical Rough-in</option>
              <option value="drywall">Drywall</option>
              <option value="finish">Finish / Final</option>
            </select>
          </div>
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={() => setSubmitted(true)}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-2 active:bg-blue-700 transition-colors">
            
            <Upload className="w-5 h-5" />
            Submit Photos
          </button>
        </div>
      </main>
    </div>);

}