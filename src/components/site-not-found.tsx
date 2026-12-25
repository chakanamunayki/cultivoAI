"use client";

import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";

const EN = {
  title: "Page not found",
  body: "The page you're looking for doesn't exist or has been moved.",
  home: "Go home",
};
const ES: typeof EN = {
  title: "Página no encontrada",
  body: "La página que buscas no existe o cambió de lugar.",
  home: "Ir al inicio",
};

export function SiteNotFound() {
  const { locale } = useLocale();
  const text = locale === "es" ? ES : EN;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <FileQuestion className="h-16 w-16 text-muted-foreground" />
        </div>
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <h2 className="text-xl font-semibold mb-4">{text.title}</h2>
        <p className="text-muted-foreground mb-6">
          {text.body}
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href={localePath(locale, "/")}>{text.home}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
