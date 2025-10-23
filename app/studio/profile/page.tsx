// app/studio/profile/page.tsx
import { requireAuthedWithLanding } from "@/lib/auth/redirects";

async function saveStudio(formData: FormData) {
  "use server";
  const { sb, user } = await requireAuthedWithLanding();
  const payload = {
    user_id: user.id,
    name: formData.get("name"),
    address: formData.get("address"),
    state: formData.get("state"),
    description: formData.get("description"),
    size: formData.get("size"),
  };
  const { error } = await sb.from("studios").upsert(payload, { onConflict: "user_id" });
  if (error) throw error;
}

export default async function StudioProfilePage() {
  await requireAuthedWithLanding();
  return (
    <form action={saveStudio} className="max-w-2xl space-y-4 rounded-xl border bg-white p-6">
      <h1 className="text-2xl font-bold">Studio Profile</h1>

      <label className="block">
        <span className="text-sm">Studio name</span>
        <input name="name" className="input" required />
      </label>
      <label className="block">
        <span className="text-sm">Address</span>
        <input name="address" className="input" />
      </label>
      <label className="block">
        <span className="text-sm">State / Region</span>
        <input name="state" className="input" />
      </label>
      <label className="block">
        <span className="text-sm">Description</span>
        <textarea name="description" className="textarea" rows={5} />
      </label>
      <label className="block">
        <span className="text-sm">Studio size</span>
        <select name="size" className="input">
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>
      </label>

      <button className="rounded-md bg-[#1f241f] px-4 py-2 text-white">Save Studio</button>
    </form>
  );
}
