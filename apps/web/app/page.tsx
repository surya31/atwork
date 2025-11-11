import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  return (
    <section className="flex flex-col gap-8 rounded-[40px] bg-white/80 p-10 shadow-card lg:flex-row">
      <div className="flex flex-1 flex-col gap-6">
        <span className="badge-emoji w-fit">🚀 Growth vibes · 🎧 Conversaciones reales</span>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
          YOLOland: tu coach de idiomas que sonríe contigo y corrige sin miedo
        </h1>
        <p className="text-lg text-slate-600">
          Practica 10 minutos al día con un coach impulsado por IA que detecta tu ánimo, te da feedback útil y convierte cada
          sesión en una aventura ligera. Comprueba si la experiencia te engancha desde la primera conversación.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href={session ? "/dashboard" : "/auth/signin"}>{session ? "Ir al dashboard" : "Empieza ahora"}</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/onboarding">Hacer el micro-check de nivel</Link>
          </Button>
        </div>
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <div className="absolute inset-0 animate-float rounded-[40px] bg-gradient-to-br from-brand-soft via-white to-pink-100 opacity-80" />
        <Image
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
          alt="Person speaking with confidence"
          width={480}
          height={480}
          className="relative z-10 rounded-[32px] object-cover shadow-2xl"
        />
      </div>
    </section>
  );
}
