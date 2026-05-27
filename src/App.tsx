import { useState } from "react"
import { Sparkles, Clock, Mic } from "lucide-react"
import { Button } from "./components/ui/button"
import { Input } from "./components/ui/input"
import { Label } from "./components/ui/label"
import { Card, CardContent } from "./components/ui/card"

// ─── Types ──────────────────────────────────────────────────────────────────
interface FormState {
  topic: string
  duration: string
}

const defaultForm: FormState = {
  topic: "",
  duration: "",
}

interface ScriptScene {
  section: string
  line: string
  visual: string
}

interface WebhookOutput {
  duration: string
  hook: string
  script: ScriptScene[]
  full_script: string
  cta: string
  tone_used: string
}

// ─── Components ─────────────────────────────────────────────────────────────

function FieldRow({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="font-medium text-slate-700">{label}</Label>
      {children}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center p-8">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 ring-1 ring-indigo-100/50 shadow-sm">
        <Sparkles className="w-8 h-8 text-indigo-500" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">Your generated content will appear here</h3>
      <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
        Enter topic and duration, then click <span className="font-medium text-indigo-500">Generate Content</span>
      </p>
    </div>
  )
}

function FormattedOutput({ data }: { data: WebhookOutput[] }) {
  const item = data[0]
  if (!item || !item.hook) return null

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-8 max-w-4xl">
      {/* Metadata / Overview */}
      <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
        {item.duration && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400"><Clock size={16} /></span>
            <span className="text-sm font-medium text-slate-700">Duration: {item.duration}</span>
          </div>
        )}
        {item.tone_used && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400"><Mic size={16} /></span>
            <span className="text-sm font-medium text-slate-700">Tone: {item.tone_used}</span>
          </div>
        )}
      </div>

      {/* The Hook */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">The Hook</h4>
        <div className="pl-4 border-l-2 border-indigo-500 text-slate-800 font-medium text-lg md:text-xl leading-relaxed">
          "{item.hook}"
        </div>
      </div>

      {/* Script Breakdown */}
      {item.script && item.script.length > 0 && (
        <div className="space-y-4 pt-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Scene-by-Scene Breakdown</h4>
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <div className="col-span-2">Section</div>
              <div className="col-span-5">Audio / Line</div>
              <div className="col-span-5">Visual Direction</div>
            </div>
            <div className="divide-y divide-slate-100">
              {item.script.map((scene, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-4 p-4 items-start hover:bg-slate-50/50 transition-colors">
                  <div className="col-span-2">
                    <span className="inline-flex text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      {scene.section}
                    </span>
                  </div>
                  <div className="col-span-5 text-sm text-slate-800 font-medium leading-relaxed">
                    {scene.line}
                  </div>
                  <div className="col-span-5 text-sm text-slate-500 leading-relaxed">
                    {scene.visual}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Script */}
      <div className="space-y-3 pt-4">
        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Full Teleprompter Script</h4>
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 leading-loose text-[15px]">
          {item.full_script}
        </div>
      </div>

      {/* CTA */}
      <div className="space-y-3 pt-4">
        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Call to Action</h4>
        <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-indigo-900 font-medium">
          {item.cta}
        </div>
      </div>

    </div>
  )
}

// ─── Main App ───────────────────────────────────────────────────────────────

export default function App() {
  const [form, setForm] = useState<FormState>(defaultForm)
  const [loading, setLoading] = useState(false)
  const [output, setOutput] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    setOutput(null)
    try {
      const response = await fetch("https://n8n.ianman.com/webhook/contentscripting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: form.topic, duration: form.duration })
      })

      const rawText = await response.text()

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${rawText}`)
      }

      try {
        const parsed = JSON.parse(rawText)
        setOutput(parsed)
      } catch (e) {
        setOutput({ _raw: rawText })
      }
    } catch (err: any) {
      setError(err.message || "Failed to generate content.")
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = form.topic.trim() !== "" && form.duration.trim() !== ""

  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans">
      {/* ── Header ── */}
      <header className="border-b border-[#eae6df] bg-[#faf9f6]/90 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 h-[68px] flex items-center justify-between">
          <a href="https://www.essnps.com" target="_blank" rel="noopener noreferrer" className="flex items-center shrink-0">
            <img
              src="/essnps-logo.svg"
              alt="ESSNPS® — Sourcing Supply and Procurement"
              width={175}
              height={44}
              style={{ height: '44px', width: '175px', objectFit: 'contain' }}
            />
          </a>
          <a
            href="mailto:rfq@essnps.com"
            className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#f26722] transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span className="font-medium">rfq@essnps.com</span>
          </a>
        </div>
      </header>

      {/* ── Main Layout ── */}
      <main className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr] gap-6 items-start h-full">

          {/* ════ LEFT — Input Panel ════ */}
          <Card className="shadow-sm border-[#eae6df] bg-white rounded-xl">
            <CardContent className="p-6 space-y-6">
              <FieldRow label="Topic" htmlFor="topic">
                <Input
                  id="topic"
                  placeholder="Enter content topic..."
                  value={form.topic}
                  onChange={handleChange("topic")}
                  className="bg-white shadow-sm h-11"
                />
              </FieldRow>

              <FieldRow label="Duration" htmlFor="duration">
                <Input
                  id="duration"
                  placeholder="e.g. 30 sec, 1 min, 5 min"
                  value={form.duration}
                  onChange={handleChange("duration")}
                  className="bg-white shadow-sm h-11"
                />
              </FieldRow>

              <div className="pt-2">
                <Button
                  id="generate-btn"
                  variant="primary"
                  size="lg"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm h-12 text-[15px] font-medium transition-all"
                  onClick={handleGenerate}
                  loading={loading}
                  disabled={!isFormValid}
                >
                  {!loading && (
                    <Sparkles size={18} className="mr-2 opacity-90" />
                  )}
                  {loading ? "Generating Content..." : "Generate Content"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* ════ RIGHT — Output Panel ════ */}
          <Card className="shadow-sm border-[#eae6df] bg-white rounded-xl h-[calc(100vh-140px)] min-h-[500px] overflow-hidden flex flex-col">
            <CardContent className="flex-1 p-0 overflow-y-auto">
              {!loading && !output && !error && (
                <div className="h-full w-full flex items-center justify-center bg-slate-50/30">
                  <EmptyState />
                </div>
              )}

              {loading && (
                <div className="h-full w-full flex flex-col items-center justify-center bg-slate-50/30 gap-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-2 border-indigo-100" />
                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 animate-spin" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">Generating content via n8n...</p>
                </div>
              )}

              {error && (
                <div className="h-full w-full flex flex-col items-center justify-center p-8 bg-red-50/30">
                  <div className="p-4 rounded-lg bg-red-50 border border-red-100 text-red-600 max-w-lg text-center text-sm">
                    <p className="font-semibold mb-1">Generation Failed</p>
                    <p className="opacity-90">{error}</p>
                    <p className="mt-3 text-xs opacity-70">
                      Note: Ensure the backend workflow is active and accessible.
                    </p>
                  </div>
                </div>
              )}

              {output && (
                <div className="p-8 h-full overflow-y-auto">
                  <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2 border-b border-slate-100 pb-4">
                    <Sparkles size={24} className="text-indigo-500" />
                    Generated Content
                  </h3>

                  {Array.isArray(output) && output.length > 0 && output[0].hook ? (
                    <FormattedOutput data={output} />
                  ) : (
                    <div className="bg-[#fdfcfb] rounded-xl border border-[#eae6df] p-6 text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed shadow-sm">
                      {output._raw ? output._raw : JSON.stringify(output, null, 2)}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  )
}
