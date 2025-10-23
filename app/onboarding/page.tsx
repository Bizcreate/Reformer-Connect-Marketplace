// app/onboarding/page.tsx
"use client"

import { useMemo, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

const PILATES_LEVELS = ["MAT", "REFORMER", "COMPREHENSIVE", "ADVANCED"] as const
const EQUIPMENT = ["REFORMER","CADILLAC","CHAIR","TOWER","MAT","BARREL"] as const
const OTHER_DISCIPLINES = ["Yoga","Barre"] as const

export default function OnboardingPage() {
  const sp = useSearchParams()
  const initialType = (sp.get("type") as "instructor"|"studio"|null) ?? "instructor"
  const [type, setType] = useState<"instructor"|"studio">(initialType)

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Create your profile</h1>
          <div className="flex gap-2 text-sm">
            <button
              onClick={()=>setType("instructor")}
              className={`px-3 py-1.5 rounded-full border ${type==="instructor"?"bg-[#232a26] text-white":"bg-white"}`}
            >Instructor</button>
            <button
              onClick={()=>setType("studio")}
              className={`px-3 py-1.5 rounded-full border ${type==="studio"?"bg-[#232a26] text-white":"bg-white"}`}
            >Studio</button>
          </div>
        </div>
        {type==="instructor" ? <InstructorForm/> : <StudioForm/>}
        <div className="mt-6">
          <Link href="/" className="underline text-gray-600">Back to home</Link>
        </div>
      </div>
    </div>
  )
}

function Chip({active,label,onClick}:{active:boolean;label:string;onClick:()=>void}) {
  return (
    <button type="button" onClick={onClick}
      className={`px-3 py-1.5 rounded-full border text-sm
        ${active ? "bg-orange-100 border-orange-200 text-orange-700" : "bg-white border-gray-200"}`}>
      {label}
    </button>
  )
}

function InstructorForm() {
  const sb = useMemo(()=>createClient(),[])
  const router = useRouter()

  const [level, setLevel] = useState<(typeof PILATES_LEVELS)[number]>("REFORMER")
  const [equipment, setEquipment] = useState<string[]>(["REFORMER","MAT"])
  const [state, setState] = useState("")
  const [bio, setBio] = useState("")
  const [disciplines, setDisciplines] = useState<string[]>([])

  const [loading,setLoading] = useState(false)
  const [error,setError] = useState<string|null>(null)
  const [ok,setOk] = useState<string|null>(null)

  const toggle = (v:string, list:string[], set:(next:string[])=>void) => {
    set(list.includes(v) ? list.filter(x=>x!==v) : [...list, v])
  }

  async function submit() {
    setLoading(true); setError(null); setOk(null)
    try {
      const { data: { user }, error: userErr } = await sb.auth.getUser()
      if (userErr) throw userErr
      if (!user) throw new Error("Please sign in first.")

      const { error } = await sb.from("instructors").upsert({
        user_id: user.id,
        bio: bio || null,
        equipment,
        pilates_level: level,      // if your column is named pilates_level, rename it in DB to pilates_level. If not, also keep inserting pilates_level for now:
        pilates_level: level,       // TEMP compatibility; remove once DB is clean
        state: state || null,
        is_active: true
      }, { onConflict: "user_id" })
      if (error) throw error

      setOk("Saved! Redirecting to dashboard…")
      router.push("/instructor/dashboard")
    } catch (e:any) {
      setError(e.message || "Failed to save profile.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border bg-white p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">Pilates Level</label>
        <select value={level} onChange={e=>setLevel(e.target.value as any)}
          className="w-full border rounded-lg px-3 py-2">
          {PILATES_LEVELS.map(l=><option key={l}>{l}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Equipment</label>
        <div className="flex flex-wrap gap-2">
          {EQUIPMENT.map(e=>(
            <Chip key={e} label={e} active={equipment.includes(e)} onClick={()=>toggle(e, equipment, setEquipment)} />
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Also teaches</label>
        <div className="flex flex-wrap gap-2">
          {OTHER_DISCIPLINES.map(d=>(
            <Chip key={d} label={d} active={disciplines.includes(d)} onClick={()=>toggle(d, disciplines, setDisciplines)} />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">Optional. (Kept in profile soon)</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">State / Region</label>
        <input value={state} onChange={e=>setState(e.target.value)} placeholder="e.g., NSW"
          className="w-full border rounded-lg px-3 py-2"/>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Bio</label>
        <textarea rows={4} value={bio} onChange={e=>setBio(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"/>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={submit} disabled={loading}
          className="px-4 py-2 rounded-lg bg-[#232a26] text-white disabled:opacity-50">
          {loading ? "Saving…" : "Save Instructor"}
        </button>
        <Link href="/" className="px-4 py-2 rounded-lg border">Cancel</Link>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}
      {ok && <div className="text-sm text-green-600">{ok}</div>}
    </div>
  )
}

function StudioForm() {
  const sb = useMemo(()=>createClient(),[])
  const router = useRouter()
  const [name,setName] = useState("")
  const [address,setAddress] = useState("")
  const [state,setState] = useState("")
  const [desc,setDesc] = useState("")
  const [size,setSize] = useState<"Small"|"Medium"|"Large">("Medium")
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState<string|null>(null)

  async function submit() {
    setLoading(true); setError(null)
    try {
      const { data: { user }, error: uerr } = await sb.auth.getUser()
      if (uerr) throw uerr
      if (!user) throw new Error("Please sign in first.")

      const { error } = await sb.from("studios").upsert({
        user_id: user.id,
        name,
        address: address || null,
        state: state || null,
        description: desc || null,
        size
      }, { onConflict: "user_id" })
      if (error) throw error
      router.push("/studio/dashboard")
    } catch (e:any) {
      setError(e.message || "Failed to save studio.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border bg-white p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">Studio name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full border rounded-lg px-3 py-2"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input value={address} onChange={e=>setAddress(e.target.value)} className="w-full border rounded-lg px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">State / Region</label>
          <input value={state} onChange={e=>setState(e.target.value)} className="w-full border rounded-lg px-3 py-2"/>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea rows={4} value={desc} onChange={e=>setDesc(e.target.value)} className="w-full border rounded-lg px-3 py-2"/>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Studio size</label>
        <select value={size} onChange={e=>setSize(e.target.value as any)} className="w-full border rounded-lg px-3 py-2">
          <option>Small</option><option>Medium</option><option>Large</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={submit} disabled={loading}
          className="px-4 py-2 rounded-lg bg-[#232a26] text-white disabled:opacity-50">
          {loading ? "Saving…" : "Save Studio"}
        </button>
        <Link href="/" className="px-4 py-2 rounded-lg border">Cancel</Link>
      </div>
      {error && <div className="text-sm text-red-600">{error}</div>}
    </div>
  )
}
