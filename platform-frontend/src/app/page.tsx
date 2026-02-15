"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Users } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight">HxH Adoption</span>
        <div className="flex gap-2">
          <Link href="/children">
            <Button variant="ghost" size="sm">
              Children
            </Button>
          </Link>
          <Link href="/adopt">
            <Button variant="ghost" size="sm">
              Adopt
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" size="sm">
              Admin
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-6 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Every child deserves a safe home
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Inspired by Hunter × Hunter — just like Gon, many children need care
          and protection. Our platform matches children with verified, loving
          families while keeping dangerous individuals away.
        </p>

        <div className="flex gap-3 mt-4">
          <Link href="/children">
            <Button size="lg">View Children</Button>
          </Link>
          <Link href="/adopt">
            <Button size="lg" variant="outline">
              Become an Adopter
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <Heart className="size-8" />
            <h3 className="font-semibold">Match Children</h3>
            <p className="text-sm text-muted-foreground">
              Consider preferences, needs, and compatibility to find the best
              family for every child.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <Shield className="size-8" />
            <h3 className="font-semibold">Verify Adopters</h3>
            <p className="text-sm text-muted-foreground">
              Ensure families are safe, responsible, and capable of providing a
              healthy environment.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <Users className="size-8" />
            <h3 className="font-semibold">Protect Children</h3>
            <p className="text-sm text-muted-foreground">
              Block anyone with harmful intent from the adoption process — no
              Hisokas allowed.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
