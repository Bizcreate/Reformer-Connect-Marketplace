"use client"

import { useEffect, useMemo, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type MediaItem = { url: string, kind: "image" | "video" }

export default function EditProfilePage() {
  const sb = useMemo(() => createClient(), [])
  const router = useRouter()

  const [role, setRole] = useState<"INSTRUCTOR"|"STUDIO"|null>(null)
  const [first, setFirst] = useState("")
  const [last, setLast] = useState("")
  const [stateVal, setStateVal] = useState("")

  // instructor fields
  const [bio, setBio] = useState("")
  const [level, setLevel] = useState<""|"BEGINNER"|"REFORMER"|"COMPREHENSIVE"|"ADVANCED">("")
  const [equipment, setEquipment] = useState<string[]>([])
  const [skills, setSkills] = useState<string>("")
  const [cvUrl, setCvUrl] = useState<string | null>(null)
  const [certs, setCerts] = useState<string[]>([])
  const [mediaUrls, setMediaUrls] = useState<MediaItem[]>([])
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    (async () => {
      const { data: { user } } = await sb.auth.getUser()
      if (!user) { router.push("/login"); return }

      // profiles
      const { data: p } = await sb.from("profiles").select("role,first_name,last_name").eq("id", user.id).maybeSingle()
      if (p) {
        setRole(p.role as any)
        setFirst(p.first_name ?? "")
        setLast(p.last_name ?? "")
      }

      // instructors (if role)
      const { data: i } = await sb.from("instructors").select("*").eq("user_id", user.id).maybeSingle()
      if (i) {
        setBio(i.bio ?? "")
        setLevel((i.pilates_level as any) ?? "")
        setEquipment(i.equipment ?? [])
        setSkills((i.skills ?? []).join(", "))
        setStateVal(i.state ?? "")
        setCvUrl(i.cv_url ?? null)
        setCerts(i.certifications ?? [])
        setMediaUrls((i.media_urls ?? []).map((u:string) => ({ url: u, kind: isVideo(u) ? "video" : "image" })))
      }
    })()
  }, [sb, router])

  function isVideo(u: string) {
    const s = u.toLowerCase()
    return s.includes("youtube.com") || s.includes("youtu.be") || s.includes("vimeo.com") || s.endsWith(".mp4") || s.endsWith(".webm")
  }

  async function onUploadCV(file: File) {
    if (!file.name.toLowerCase().endsWith(".pdf")) { alert("PDF only"); return }
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return
    const path = `cv/${user.id}.pdf`
    const { error } = await sb.storage.from("uploads").upload(path, file, { upsert: true, contentType: "application/pdf" })
    if (error) { alert(error.message); return }
    const { data } = sb.storage.from("uploads").getPublicUrl(path)
    setCvUrl(data.publicUrl)
  }

  async function onUploadImages(files: FileList) {
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return
    const list: MediaItem[] = []
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop()?.toLowerCase()
      if (!ext || !["jpg","jpeg","png","webp"].includes(ext)) continue
      const path = `media/${user.id}/${Date.now()}-${file.name}`
      const { error } = await sb.storage.from("uploads").upload(path, file, { upsert: true })
      if (error) { alert(error.message); continue }
      const { data } = sb.storage.from("uploads").getPublicUrl(path)
      list.push({ url: data.publicUrl, kind: "image" })
    }
    setMediaUrls(prev => [...prev, ...list])
  }

  function addVideoUrl(u: string) {
    if (!u) return
    setMediaUrls(prev => [...prev, { url: u, kind: "video" }])
  }

  const toggleEquipment = (e: string) =>
    setEquipment(prev => prev.includes(e) ? prev.filter(x=>x!==e) : [...prev, e])

  const save = async () => {
    setBusy(true)
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return

    await sb.from("profiles").upsert({
      id: user.id,
      role,
      first_name: first || null,
      last_name: last || null,
    })

    if (role === "INSTRUCTOR") {
      await sb.from("instructors").upsert({
        user_id: user.id,
        bio: bio || null,
        pilates_level: level || null,
        equipment,
        skills: skills.split(",").map(s=>s.trim()).filter(Boolean),
        state: stateVal || null,
        cv_url: cvUrl,
        certifications: certs,
        media_urls: mediaUrls.map(m=>m.url),
      }, { onConflict: "user_id" })
    }

    setBusy(false)
    alert("Saved!")
  }

  const EQUIP = ["REFORMER","CADILLAC","CHAIR","TOWER","WUNDA","BARRELS","MAT"]

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="font-medium mb-1">First name</div>
          <input className="w-full border rounded px-3 py-2" value={first} onChange={e=>setFirst(e.target.value)}/>
        </div>
        <div>
          <div className="font-medium mb-1">Last name</div>
          <input className="w-full border rounded px-3 py-2" value={last} onChange={e=>setLast(e.target.value)}/>
        </div>
        <div>
          <div className="font-medium mb-1">State / Region</div>
          <input className="w-full border rounded px-3 py-2" value={stateVal} onChange={e=>setStateVal(e.target.value)}/>
        </div>
        <div>
          <div className="font-medium mb-1">Role</div>
          <select className="w-full border rounded px-3 py-2" value={role ?? ""} onChange={e=>setRole(e.target.value as any)}>
            <option value="">Select role</option>
            <option value="INSTRUCTOR">Instructor</option>
            <option value="STUDIO">Studio</option>
          </select>
        </div>
      </div>

      {role === "INSTRUCTOR" && (
        <>
          <div>
            <div className="font-medium mb-1">Bio</div>
            <textarea className="w-full border rounded px-3 py-2" rows={5} value={bio} onChange={e=>setBio(e.target.value)}/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="font-medium mb-1">Pilates Level</div>
              <select className="w-full border rounded px-3 py-2" value={level} onChange={e=>setLevel(e.target.value as any)}>
                <option value="">Select level</option>
                <option value="BEGINNER">Beginner</option>
                <option value="REFORMER">Reformer</option>
                <option value="COMPREHENSIVE">Comprehensive</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <div className="font-medium mb-2">Equipment</div>
              <div className="flex flex-wrap gap-2">
                {EQUIP.map(e => (
                  <button key={e} type="button"
                    onClick={()=>toggleEquipment(e)}
                    className={`px-3 py-1.5 rounded-full border text-sm ${equipment.includes(e) ? "bg-orange-100 border-orange-300 text-orange-700" : "bg-white border-gray-200"}`}>
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="font-medium mb-1">Skills (comma separated)</div>
            <input className="w-full border rounded px-3 py-2" value={skills} onChange={e=>setSkills(e.target.value)} placeholder="e.g., Cueing, Prenatal, Rehab"/>
          </div>

          {/* Certifications */}
          <div>
            <div className="font-medium mb-1">Certifications</div>
            <div className="space-y-2">
              {certs.map((c,i)=>(
                <div key={i} className="flex gap-2">
                  <input className="flex-1 border rounded px-3 py-2" value={c}
                         onChange={e=>{
                           const next=[...certs]; next[i]=e.target.value; setCerts(next)
                         }}/>
                  <button className="border rounded px-3" onClick={()=>setCerts(certs.filter((_,idx)=>idx!==i))}>Remove</button>
                </div>
              ))}
              <button className="border rounded px-3 py-1.5" onClick={()=>setCerts([...certs,""])}>Add certification</button>
            </div>
          </div>

          {/* CV upload */}
          <div className="space-y-2">
            <div className="font-medium">Upload CV (PDF)</div>
            <input type="file" accept="application/pdf" onChange={e=>{const f=e.target.files?.[0]; if (f) onUploadCV(f)}} />
            {cvUrl && <a href={cvUrl} target="_blank" className="underline text-orange-600">Preview / Download CV</a>}
          </div>

          {/* Media gallery */}
          <div className="space-y-3">
            <div className="font-medium">Portfolio Media</div>
            <div className="text-sm text-gray-600">Upload images or paste video links (YouTube/Vimeo/MP4).</div>
            <input type="file" multiple accept="image/*" onChange={e=>e.target.files && onUploadImages(e.target.files)} />
            <div className="flex gap-2 mt-2">
              <input id="videoUrl" placeholder="https://youtu.be/…" className="flex-1 border rounded px-3 py-2"/>
              <button className="border rounded px-3"
                onClick={()=>{
                  const el = document.getElementById("videoUrl") as HTMLInputElement
                  if (el?.value) { addVideoUrl(el.value); el.value="" }
                }}>
                Add video URL
              </button>
            </div>

            {mediaUrls.length>0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                {mediaUrls.map((m, i)=>(
                  <div key={i} className="border rounded overflow-hidden">
                    {m.kind==="image" ? (
                      <img src={m.url} alt="" className="w-full h-36 object-cover" />
                    ) : (
                      <div className="aspect-video">
                        <iframe className="w-full h-full" src={m.url} allowFullScreen />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <div className="flex gap-2">
        <button onClick={save} disabled={busy} className="bg-gray-800 text-white px-4 py-2 rounded">
          {busy ? "Saving…" : "Save"}
        </button>
        <button onClick={()=>router.push("/profile")} className="border px-4 py-2 rounded">Cancel</button>
      </div>
    </div>
  )
}
