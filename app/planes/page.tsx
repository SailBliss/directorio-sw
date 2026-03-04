"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Emprendedora Miembro",
    price: "$X / mes",
    description: "Networking práctico, visibilidad y acompañamiento diario.",
    benefits: ["Acceso a la comunidad", "Perfil en directorio público", "Alertas de ferias y espacios", "Playbooks accionables"],
    href: "/unete?plan=miembro"
  },
  {
    name: "Emprendedora Aliada",
    price: "$X / mes",
    description: "Para quienes lideran espacios y quieren amplificar su marca.",
    benefits: ["Todo lo de Miembro", "Spots de visibilidad destacados", "Cupos en talleres/mentorías", "Beneficios y perks cruzados"],
    href: "/unete?plan=aliada"
  }
];

export default function PlanesPage() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-14">
      <div className="mx-auto max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          <p className="text-sm font-semibold text-[#f18db1] uppercase tracking-wide">Planes</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#3e403f]">Elige cómo quieres crecer</h1>
          <p className="text-gray-600">Precios placeholder — defínelos luego. Todo es sin pagos en línea.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className="border border-[rgba(0,0,0,0.08)] shadow-[0_24px_90px_-75px_rgba(0,0,0,0.55)] bg-white"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-bold tracking-tight text-[#3e403f]">{plan.name}</CardTitle>
                  <span className="rounded-full bg-[#f18db1]/10 px-3 py-1 text-xs font-semibold text-[#f18db1]">
                    Recomendado
                  </span>
                </div>
                <CardDescription className="text-base text-gray-600">{plan.description}</CardDescription>
                <div className="text-3xl font-bold tracking-tight text-[#3e403f]">{plan.price}</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-gray-700">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#f18db1]" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href={plan.href}>
                  <Button className="w-full rounded-full bg-black text-white hover:bg-black/90">Elegir este plan</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}


