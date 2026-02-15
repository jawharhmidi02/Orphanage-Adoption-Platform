"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createChildSchema, type CreateChildInput } from "@/lib/schemas";
import { api } from "@/lib/api";
import type { Child, Adopter, AdoptionRequest } from "@/lib/types";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowLeft, Loader2, Plus, Check, X, Trash2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AdminPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [adopters, setAdopters] = useState<Adopter[]>([]);
  const [requests, setRequests] = useState<AdoptionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [addChildOpen, setAddChildOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [c, a, r] = await Promise.all([
        api<Child[]>("/children"),
        api<Adopter[]>("/adopters"),
        api<AdoptionRequest[]>("/adoption-requests"),
      ]);
      setChildren(c);
      setAdopters(a);
      setRequests(r);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateChildInput>({
    resolver: zodResolver(createChildSchema) as any,
    defaultValues: {
      name: "",
      age: 0,
      gender: "male",
      needs: "",
      preferences: "",
      photo_url: "",
    },
  });

  const onAddChild = async (data: CreateChildInput) => {
    try {
      await api("/children", {
        method: "POST",
        body: JSON.stringify(data),
      });
      toast.success("Child added successfully");
      setAddChildOpen(false);
      reset();
      loadData();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to add child");
    }
  };

  const deleteChild = async (id: string) => {
    try {
      await api(`/children/${id}`, { method: "DELETE" });
      toast.success("Child removed");
      loadData();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to delete");
    }
  };

  const verifyAdopter = async (id: string, status: string, reason?: string) => {
    try {
      await api(`/adopters/${id}/verify`, {
        method: "PATCH",
        body: JSON.stringify({
          verification_status: status,
          rejection_reason: reason || "",
        }),
      });
      toast.success(`Adopter ${status}`);
      loadData();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to verify");
    }
  };

  const updateRequest = async (id: string, status: string) => {
    try {
      await api(`/adoption-requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(`Request ${status}`);
      loadData();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <span className="text-lg font-bold tracking-tight">
          Admin Dashboard
        </span>
        <div />
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <Tabs defaultValue="children">
          <TabsList className="mb-6">
            <TabsTrigger value="children">
              Children ({children.length})
            </TabsTrigger>
            <TabsTrigger value="adopters">
              Adopters ({adopters.length})
            </TabsTrigger>
            <TabsTrigger value="requests">
              Requests ({requests.length})
            </TabsTrigger>
          </TabsList>

          {/* Children Tab */}
          <TabsContent value="children">
            <div className="flex justify-end mb-4">
              <Dialog open={addChildOpen} onOpenChange={setAddChildOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="size-4 mr-1" />
                    Add Child
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Child</DialogTitle>
                  </DialogHeader>
                  <form
                    onSubmit={handleSubmit(onAddChild)}
                    className="space-y-4 mt-2"
                  >
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input {...register("name")} placeholder="Child name" />
                      {errors.name && (
                        <p className="text-xs text-destructive">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Age</Label>
                        <Input
                          {...register("age", { valueAsNumber: true })}
                          type="number"
                          min={0}
                          max={17}
                        />
                        {errors.age && (
                          <p className="text-xs text-destructive">
                            {errors.age.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select
                          defaultValue="male"
                          onValueChange={(v) =>
                            setValue("gender", v as "male" | "female")
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Needs</Label>
                      <Textarea
                        {...register("needs")}
                        placeholder="Special needs or requirements..."
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Preferences</Label>
                      <Textarea
                        {...register("preferences")}
                        placeholder="Child's preferences..."
                        rows={2}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader2 className="size-4 animate-spin mr-2" />
                      ) : null}
                      Add Child
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {children.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center text-muted-foreground py-8"
                      >
                        No children added yet
                      </TableCell>
                    </TableRow>
                  )}
                  {children.map((child) => (
                    <TableRow key={child.id}>
                      <TableCell className="font-medium">
                        {child.name}
                      </TableCell>
                      <TableCell>{child.age}</TableCell>
                      <TableCell className="capitalize">
                        {child.gender}
                      </TableCell>
                      <TableCell>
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
                      </TableCell>
                      <TableCell>
                        {requests.some((r) => r.child_id === child.id) ? (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span tabIndex={0} className="inline-flex">
                                <Button variant="ghost" size="sm" disabled>
                                  <Trash2 className="size-4" />
                                </Button>
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              Cannot delete — child has adoption requests
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteChild(child.id)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Adopters Tab */}
          <TabsContent value="adopters">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Criminal Record</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adopters.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center text-muted-foreground py-8"
                      >
                        No adopters registered yet
                      </TableCell>
                    </TableRow>
                  )}
                  {adopters.map((adopter) => (
                    <TableRow key={adopter.id}>
                      <TableCell className="font-medium">
                        {adopter.name}
                      </TableCell>
                      <TableCell>{adopter.email}</TableCell>
                      <TableCell>
                        {adopter.has_criminal_record ? (
                          <Badge variant="destructive">Yes</Badge>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            No
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            adopter.verification_status === "approved"
                              ? "default"
                              : adopter.verification_status === "rejected"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {adopter.verification_status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {adopter.verification_status === "pending" && (
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                verifyAdopter(adopter.id, "approved")
                              }
                            >
                              <Check className="size-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                verifyAdopter(
                                  adopter.id,
                                  "rejected",
                                  "Does not meet requirements",
                                )
                              }
                            >
                              <X className="size-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Child</TableHead>
                    <TableHead>Adopter</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center text-muted-foreground py-8"
                      >
                        No adoption requests yet
                      </TableCell>
                    </TableRow>
                  )}
                  {requests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">
                        {req.child?.name || req.child_id}
                      </TableCell>
                      <TableCell>
                        {req.adopter?.name || req.adopter_id}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            req.status === "approved"
                              ? "default"
                              : req.status === "rejected"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {req.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(req.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {req.status === "pending" && (
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateRequest(req.id, "approved")}
                            >
                              <Check className="size-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateRequest(req.id, "rejected")}
                            >
                              <X className="size-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
