"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, UploadCloud, Building2, User } from "lucide-react"

export default function RegisterPage() {
  const [userType, setUserType] = useState<"studio" | "instructor" | null>(null)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [certs, setCerts] = useState<string[]>([])
  const [equip, setEquip] = useState<string[]>([])
  const [days, setDays] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [cvUrl, setCvUrl] = useState<string | null>(null)

  const pilatesLevels = ["Mat", "Reformer", "Comprehensive", "Advanced"]
  const equipment = ["Reformer", "Cadillac", "Chair", "Tower", "Wunda", "Barrels", "Mat"]
  const availabilityDays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
  const fitnessSkills = ["Programming","Rehab-informed","Pre/Post-natal","Corporate workshops"]

  const toggle = (arr: string[], setArr: (v: string[]) => void, value: string) => {
    setArr(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value])
  }

  async function handleCvUpload(file: File) {
    try {
      setUploading(true)
      const fd = new FormData()
      fd.append("file", file)
      const res = await fetch("/api/uploads", { method: "POST", body: fd })
      const json = await res.json().catch(() => null)
      if (json?.url) setCvUrl(json.url)
      else alert("Upload failed. (API not wired yet.)")
    } finally {
      setUploading(false)
    }
  }

  if (!userType) {
    return (
      <div className="min-h-screen bg-[hsl(var(--pc-cream))] flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center text-[hsl(var(--pc-ink))] hover:underline mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
            </Link>
            <h1 className="text-4xl font-bold mb-2">Join Pilates Connect</h1>
            <p className="text-[hsl(var(--pc-ink-3))]">Choose how you’d like to get started</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-[hsl(var(--pc-blush-200))]" onClick={() => setUserType("studio")}>
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-[hsl(var(--pc-blush-100))] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-[hsl(var(--pc-ink))]" />
                </div>
                <CardTitle className="text-2xl">I’m a Pilates Studio</CardTitle>
                <CardDescription className="text-base">Hire certified Pilates instructors & post classes</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-[hsl(var(--pc-ink-2))]">
                  <li>Post roles & class covers</li>
                  <li>Filter by level & equipment</li>
                  <li>Message & book faster</li>
                </ul>
                <Button className="w-full mt-6 bg-[hsl(var(--pc-ink))] hover:opacity-90">Register as Studio</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-[hsl(var(--pc-blush-200))]" onClick={() => setUserType("instructor")}>
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-[hsl(var(--pc-blush-100))] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <User className="h-8 w-8 text-[hsl(var(--pc-ink))]" />
                </div>
                <CardTitle className="text-2xl">I’m a Pilates Instructor</CardTitle>
                <CardDescription className="text-base">Create your profile & publish availability</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-[hsl(var(--pc-ink-2))]">
                  <li>Show certifications & equipment</li>
                  <li>Set availability & preferred rates</li>
                  <li>Apply to Pilates roles</li>
                </ul>
                <Button className="w-full mt-6 bg-[hsl(var(--pc-ink))] hover:opacity-90">Register as Instructor</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--pc-cream))] p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <button onClick={() => setUserType(null)} className="inline-flex items-center text-[hsl(var(--pc-ink))] hover:underline mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Selection
          </button>
          <h1 className="text-3xl font-bold mb-1">
            {userType === "studio" ? "Studio Registration" : "Instructor Registration"}
          </h1>
          <p className="text-[hsl(var(--pc-ink-3))]">
            {userType === "studio"
              ? "Create your studio profile and start posting Pilates jobs & classes."
              : "Build your Pilates profile, equipment experience, and availability."}
          </p>
        </div>

        <Card>
          <CardContent className="p-8">
            {userType === "studio" ? <StudioForm /> : (
              <InstructorForm
                selectedSkills={selectedSkills}
                setSelectedSkills={setSelectedSkills}
                fitnessSkills={fitnessSkills}
                pilatesLevels={pilatesLevels}
                certs={certs}
                setCerts={setCerts}
                equipment={equipment}
                equip={equip}
                setEquip={setEquip}
                availabilityDays={availabilityDays}
                days={days}
                setDays={setDays}
                uploading={uploading}
                cvUrl={cvUrl}
                onUploadCv={handleCvUpload}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

/* ------------------ Extracted Forms ------------------ */

function StudioForm() {
  return (
    <form className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label htmlFor="firstName">First Name</Label><Input id="firstName" /></div>
          <div><Label htmlFor="lastName">Last Name</Label><Input id="lastName" /></div>
        </div>
        <div><Label htmlFor="email">Email</Label><Input id="email" type="email" /></div>
        <div><Label htmlFor="phone">Phone</Label><Input id="phone" /></div>
        <div>
          <Label htmlFor="state">State</Label>
          <Select><SelectTrigger><SelectValue placeholder="Select state" /></SelectTrigger>
            <SelectContent>
              {["NSW","VIC","QLD","WA","SA","TAS","ACT","NT"].map(s=>(<SelectItem key={s} value={s}>{s}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Studio Information</h3>
        <div><Label htmlFor="studioName">Studio Name</Label><Input id="studioName" /></div>
        <div><Label htmlFor="studioAddress">Address</Label><Input id="studioAddress" /></div>
        <div><Label htmlFor="studioDescription">Description</Label><Textarea id="studioDescription" rows={4} placeholder="Equipment (Reformer/Cadillac/Chair…), class formats, values…" /></div>
        <div>
          <Label htmlFor="studioSize">Studio Size</Label>
          <Select><SelectTrigger><SelectValue placeholder="Select studio size" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
              <SelectItem value="chain">Chain/Franchise</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <TermsAndSubmit submitLabel="Create Studio Account" />
    </form>
  )
}

type InstructorFormProps = {
  selectedSkills: string[]
  setSelectedSkills: (v: string[]) => void
  fitnessSkills: string[]
  pilatesLevels: string[]
  certs: string[]
  setCerts: (v: string[]) => void
  equipment: string[]
  equip: string[]
  setEquip: (v: string[]) => void
  availabilityDays: string[]
  days: string[]
  setDays: (v: string[]) => void
  uploading: boolean
  cvUrl: string | null
  onUploadCv: (file: File) => Promise<void>
}

function InstructorForm(props: InstructorFormProps) {
  const {
    selectedSkills, setSelectedSkills, fitnessSkills,
    pilatesLevels, certs, setCerts,
    equipment, equip, setEquip,
    availabilityDays, days, setDays,
    uploading, cvUrl, onUploadCv
  } = props

  const toggle = (arr: string[], setArr: (v: string[]) => void, value: string) =>
    setArr(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value])

  return (
    <form className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Basic Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label htmlFor="firstName">First Name</Label><Input id="firstName" /></div>
          <div><Label htmlFor="lastName">Last Name</Label><Input id="lastName" /></div>
        </div>

        <div><Label htmlFor="email">Email</Label><Input id="email" type="email" /></div>
        <div><Label htmlFor="phone">Phone</Label><Input id="phone" /></div>

        <div>
          <Label>State</Label>
          <Select>
            <SelectTrigger><SelectValue placeholder="Select state" /></SelectTrigger>
            <SelectContent>
              {["NSW","VIC","QLD","WA","SA","TAS","ACT","NT"].map(s=>(
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Pilates Profile</h3>

        <div>
          <Label>Certification Level(s)</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {pilatesLevels.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => toggle(certs, setCerts, c)}
                className={`rounded-full border px-3 py-1.5 text-sm ${certs.includes(c) ? "bg-[hsl(var(--pc-blush-100))] border-[hsl(var(--pc-blush-200))] text-[hsl(var(--pc-ink))]" : "bg-white border-gray-200"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>Equipment Experience</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {equipment.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => toggle(equip, setEquip, e)}
                className={`rounded-full border px-3 py-1.5 text-sm ${equip.includes(e) ? "bg-[hsl(var(--pc-blush-100))] border-[hsl(var(--pc-blush-200))] text-[hsl(var(--pc-ink))]" : "bg-white border-gray-200"}`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>Skills (optional)</Label>
          <div className="flex flex-wrap gap-3 mt-1">
            {fitnessSkills.map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={selectedSkills.includes(s)}
                  onCheckedChange={() =>
                    setSelectedSkills(
                      selectedSkills.includes(s)
                        ? selectedSkills.filter((x) => x !== s)
                        : [...selectedSkills, s],
                    )
                  }
                />
                {s}
              </label>
            ))}
          </div>
          {selectedSkills.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-[hsl(var(--pc-blush-100))] text-[hsl(var(--pc-ink))]">
                  {skill}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="bio">Professional Bio</Label>
          <Textarea id="bio" rows={4} placeholder="Tell us about your Pilates journey, teaching style, and standout results…" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="video">Demo Video URL (optional)</Label>
            <Input id="video" type="url" placeholder="https://youtu.be/…" />
          </div>
            <div>
            <Label htmlFor="instagram">Instagram (optional)</Label>
            <Input id="instagram" type="url" placeholder="https://instagram.com/yourhandle" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="cv">Upload CV (PDF)</Label>
          <div className="flex items-center gap-3">
            <Input id="cv" type="file" accept="application/pdf"
              onChange={async (e) => { const f = e.target.files?.[0]; if (f) await onUploadCv(f) }} />
            <Button type="button" variant="outline" disabled={uploading} className="bg-transparent">
              <UploadCloud className="h-4 w-4 mr-2" /> {uploading ? "Uploading…" : "Upload"}
            </Button>
          </div>
          {cvUrl && <p className="text-sm text-green-600">Uploaded ✓ <a className="underline" href={cvUrl}>Preview CV</a></p>}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Availability & Preferences</h3>
        <div>
          <Label>Days Available</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => toggle(days, setDays, d)}
                className={`rounded-full border px-3 py-1.5 text-sm ${days.includes(d) ? "bg-[hsl(var(--pc-blush-100))] border-[hsl(var(--pc-blush-200))] text-[hsl(var(--pc-ink))]" : "bg-white border-gray-200"}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="prefType">Looking for</Label>
            <Select>
              <SelectTrigger><SelectValue placeholder="Covers / Casual / Part-time" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cover">Class covers</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="part-time">Part-time</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="minRate">Preferred Min Rate ($/class)</Label>
            <Input id="minRate" type="number" placeholder="80" />
          </div>
          <div>
            <Label htmlFor="suburbs">Primary Suburb(s)</Label>
            <Input id="suburbs" placeholder="e.g., South Yarra, Richmond" />
          </div>
        </div>

        <div>
          <Label htmlFor="availabilityNotes">Availability Notes</Label>
          <Textarea id="availabilityNotes" rows={3} placeholder="Weekday mornings, Saturdays after 9AM, short-notice covers OK" />
        </div>
      </div>

      <TermsAndSubmit submitLabel="Create Instructor Account" />
    </form>
  )
}

function TermsAndSubmit({ submitLabel }: { submitLabel: string }) {
  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center gap-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms" className="text-sm">
          I agree to the <Link href="/terms" className="underline">Terms of Service</Link> and{" "}
          <Link href="/privacy" className="underline">Privacy Policy</Link>
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="marketing" />
        <Label htmlFor="marketing" className="text-sm">Send me updates about opportunities</Label>
      </div>
      <Button type="submit" className="w-full bg-[hsl(var(--pc-ink))] hover:opacity-90 h-12 text-lg">
        {submitLabel}
      </Button>
    </div>
  )
}
