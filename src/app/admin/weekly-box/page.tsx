import { getWeeklyBox } from "@/lib/storage";
import { WeeklyBoxEditor } from "./WeeklyBoxEditor";

export const dynamic = "force-dynamic";

export default async function WeeklyBoxPage() {
  const weekly = await getWeeklyBox();
  return (
    <div>
      <h1 className="font-display text-4xl text-[var(--color-earth-800)] mb-2">
        Weekly box composition
      </h1>
      <p className="text-sm text-[var(--color-earth-500)] mb-8">
        Edit what ships this Thursday. One item per line. Last saved{" "}
        {new Date(weekly.updatedAt).toLocaleString()}.
      </p>
      <WeeklyBoxEditor initial={weekly} />
    </div>
  );
}
