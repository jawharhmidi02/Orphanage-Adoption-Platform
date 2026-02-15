"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Child, Adopter } from "@/lib/types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createAdoptionRequestSchema,
  type CreateAdoptionRequestInput,
} from "@/lib/schemas";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function ChildDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [child, setChild] = useState<Child | null>(null);
  const [adopters, setAdopters] = useState<Adopter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateAdoptionRequestInput>({
    resolver: zodResolver(createAdoptionRequestSchema) as any,
    defaultValues: { child_id: id, adopter_id: "", notes: "" },
  });

  useEffect(() => {
    Promise.all([api<Child>(`/children/${id}`), api<Adopter[]>("/adopters")])
      .then(([c, a]) => {
        setChild(c);
        setAdopters(a.filter((ad) => ad.verification_status === "approved"));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const onSubmit = async (data: CreateAdoptionRequestInput) => {
    try {
      await api("/adoption-requests", {
        method: "POST",
        body: JSON.stringify(data),
      });
      toast.success("Adoption request submitted successfully!");
      setOpen(false);
      reset();
      // Refresh child data
      const updated = await api<Child>(`/children/${id}`);
      setChild(updated);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to submit request");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !child) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-destructive">{error || "Child not found"}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <nav className="border-b border-border px-6 py-4">
        <Link
          href="/children"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-fit"
        >
          <ArrowLeft className="size-4" />
          Back to Children
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">{child.name}</CardTitle>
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
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Age</span>
                <p className="font-medium">{child.age} years old</p>
              </div>
              <div>
                <span className="text-muted-foreground">Gender</span>
                <p className="font-medium capitalize">{child.gender}</p>
              </div>
            </div>

            <Separator />

            {child.needs && (
              <div>
                <span className="text-sm text-muted-foreground">Needs</span>
                <p className="text-sm mt-1">{child.needs}</p>
              </div>
            )}

            {child.preferences && (
              <div>
                <span className="text-sm text-muted-foreground">
                  Preferences
                </span>
                <p className="text-sm mt-1">{child.preferences}</p>
              </div>
            )}

            <Separator />

            {child.status === "available" && (
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full">Adopt This Child</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Submit Adoption Request</DialogTitle>
                    <DialogDescription>
                      Select your approved adopter profile to submit a request
                      for {child.name}.
                    </DialogDescription>
                  </DialogHeader>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4 mt-2"
                  >
                    <input type="hidden" {...register("child_id")} />

                    <div className="space-y-2">
                      <Label>Adopter Profile</Label>
                      {adopters.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          No approved adopters found.{" "}
                          <Link
                            href="/adopt"
                            className="underline hover:text-foreground"
                          >
                            Register first
                          </Link>
                          .
                        </p>
                      ) : (
                        <Select
                          onValueChange={(v) => setValue("adopter_id", v)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select adopter" />
                          </SelectTrigger>
                          <SelectContent>
                            {adopters.map((a) => (
                              <SelectItem key={a.id} value={a.id}>
                                {a.name} ({a.email})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {errors.adopter_id && (
                        <p className="text-xs text-destructive">
                          {errors.adopter_id.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Notes (optional)</Label>
                      <Textarea
                        {...register("notes")}
                        placeholder="Any additional information..."
                        rows={3}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting || adopters.length === 0}
                    >
                      {isSubmitting ? (
                        <Loader2 className="size-4 animate-spin mr-2" />
                      ) : null}
                      Submit Request
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}

            {child.status === "pending" && (
              <p className="text-sm text-muted-foreground text-center py-2">
                An adoption request is pending for this child.
              </p>
            )}

            {child.status === "adopted" && (
              <p className="text-sm text-muted-foreground text-center py-2">
                This child has been adopted.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
