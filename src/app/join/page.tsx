import { Suspense } from "react";
import { Container } from "@/components/Container";
import { JoinForm } from "@/components/JoinForm";
import { Leaf, Truck, Pause } from "lucide-react";

export const metadata = {
  title: "Join REAL NATIVE · Bangalore native produce subscription",
  description:
    "Reserve your weekly box of native Indian fruits & vegetables. Delivered every Thursday across Bangalore apartments.",
};

export default function JoinPage() {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-beige-50)] min-h-screen">
      <Container size="md">
        <div className="text-center mb-12">
          <p className="eyebrow mb-4">Reserve Your Box</p>
          <h1 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)] leading-none mb-6">
            Join REAL<br />NATIVE.
          </h1>
          <p className="text-lg text-[var(--color-earth-600)] max-w-xl mx-auto leading-relaxed">
            Tell us where you live. We&rsquo;ll WhatsApp you to confirm your first Thursday
            delivery. No card. No commitments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10 text-center">
          <Perk icon={<Leaf size={18} />} text="Native heirloom · GI-certified" />
          <Perk icon={<Truck size={18} />} text="Delivered every Thursday" />
          <Perk icon={<Pause size={18} />} text="Pause, skip, switch anytime" />
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl bg-[var(--color-card)] border border-[var(--color-border)] p-10 text-center text-[var(--color-earth-500)]">
              Loading form…
            </div>
          }
        >
          <JoinForm />
        </Suspense>
      </Container>
    </section>
  );
}

function Perk({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-[var(--color-earth-600)] bg-white/60 rounded-full py-3 px-5 border border-[var(--color-border)]">
      <span className="text-[var(--color-clay-500)]">{icon}</span>
      {text}
    </div>
  );
}
