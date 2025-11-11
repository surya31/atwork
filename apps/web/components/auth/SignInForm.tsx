"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSignIn = async () => {
    setLoading(true);
    await signIn("email", { email, callbackUrl: "/dashboard" });
    setLoading(false);
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Entra a YOLOland</CardTitle>
          <CardDescription>Recibe un enlace mágico o usa tu cuenta de Google.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button onClick={handleEmailSignIn} disabled={loading || !email} className="w-full">
            {loading ? "Enviando enlace..." : "Enviar enlace mágico"}
          </Button>
          <div className="relative py-2 text-center text-sm text-slate-500">o</div>
          <Button variant="secondary" className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
            Continuar con Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
