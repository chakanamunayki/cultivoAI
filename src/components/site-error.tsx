"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { localePath } from "@/lib/locale-path";

const EN = {
  title: "Something went wrong",
  body: "An unexpected error occurred. Please try again.",
  id: "Error ID:",
  retry: "Try again",
  home: "Go home",
};
const ES: typeof EN = {
  title: "Algo salió mal",
  body: "Ocurrió un error inesperado. Inténtalo de nuevo.",
  id: "ID del error:",
  retry: "Intentar de nuevo",
  home: "Ir al inicio",
};

export function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = useLocale();
  const text = locale === "es" ? ES : EN;

  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <AlertCircle className="h-16 w-16 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold mb-4">{text.title}</h1>
        <p className="text-muted-foreground mb-6">
          {text.body}
        </p>
        {error.digest && (
          <p className="text-xs text-muted-foreground mb-4">
            {text.id} {error.digest}
          </p>
        )}
        <div className="flex gap-4 justify-center">
          <Button onClick={reset}>{text.retry}</Button>
          <Button variant="outline" onClick={() => (window.location.href = localePath(locale, "/"))}>
            {text.home}
          </Button>
        </div>
      </div>
    </div>
  );
}
