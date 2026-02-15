"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Child } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function ChildrenPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Child[]>("/children")
      .then(setChildren)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <span className="text-lg font-bold tracking-tight">Children</span>
        <div className="flex gap-2">
          <Link href="/adopt">
            <Button variant="outline" size="sm">
              Adopt
            </Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        )}

        {error && <p className="text-center text-destructive py-10">{error}</p>}

        {!loading && !error && children.length === 0 && (
          <p className="text-center text-muted-foreground py-20">
            No children available at the moment.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {children.map((child) => (
            <Link key={child.id} href={`/children/${child.id}`}>
              <Card className="hover:border-foreground/30 transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{child.name}</CardTitle>
                    <Badge
                      variant={
                        child.status === "available"
                          ? "default"
                          : child.status === "pending"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {child.status}
                    </Badge>
                  </div>
                  <CardDescription>
                    {child.age} years old · {child.gender}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {child.needs && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {child.needs}
                    </p>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
