"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAdopterSchema, type CreateAdopterInput } from "@/lib/schemas";
import { api } from "@/lib/api";
import type { Adopter } from "@/lib/types";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function AdoptPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateAdopterInput>({
    resolver: zodResolver(createAdopterSchema) as any,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      occupation: "",
      income: 0,
      has_criminal_record: false,
      motivation: "",
    },
  });

  const onSubmit = async (data: CreateAdopterInput) => {
    try {
      const result = await api<Adopter>("/adopters", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (result.verification_status === "rejected") {
        toast.error(
          "Your application was automatically rejected. Reason: " +
            result.rejection_reason,
        );
      } else {
        toast.success(
          "Application submitted! Your profile is pending review. Your ID: " +
            result.id,
        );
        reset();
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to submit");
    }
  };

  return (
    <main className="min-h-screen">
      <nav className="border-b border-border px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-fit"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Become an Adopter</CardTitle>
            <CardDescription>
              Fill out the form below to register as an adopter. Your
              application will be reviewed before you can submit adoption
              requests.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input {...register("name")} placeholder="John Doe" />
                {errors.name && (
                  <p className="text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input {...register("phone")} placeholder="+1234567890" />
                  {errors.phone && (
                    <p className="text-xs text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Occupation</Label>
                  <Input {...register("occupation")} placeholder="Engineer" />
                  {errors.occupation && (
                    <p className="text-xs text-destructive">
                      {errors.occupation.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Address</Label>
                <Input
                  {...register("address")}
                  placeholder="123 Main St, City"
                />
                {errors.address && (
                  <p className="text-xs text-destructive">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Annual Income ($)</Label>
                <Input
                  {...register("income", { valueAsNumber: true })}
                  type="number"
                  placeholder="50000"
                  min={0}
                />
                {errors.income && (
                  <p className="text-xs text-destructive">
                    {errors.income.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 py-2">
                <input
                  type="checkbox"
                  id="criminal"
                  {...register("has_criminal_record")}
                  className="size-4 rounded border-border"
                />
                <Label htmlFor="criminal" className="text-sm cursor-pointer">
                  I have a criminal record
                </Label>
              </div>
              <p className="text-xs text-muted-foreground -mt-2">
                Applicants with criminal records will be automatically rejected
                for the safety of children.
              </p>

              <div className="space-y-2">
                <Label>Motivation</Label>
                <Textarea
                  {...register("motivation")}
                  placeholder="Tell us why you want to adopt and what kind of home you can provide..."
                  rows={4}
                />
                {errors.motivation && (
                  <p className="text-xs text-destructive">
                    {errors.motivation.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="size-4 animate-spin mr-2" />
                ) : null}
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
