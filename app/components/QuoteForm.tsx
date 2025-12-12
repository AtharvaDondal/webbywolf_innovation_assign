"use client";
import React, { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const quoteSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().min(7, "Phone is required"),
  timeframe: z.string().min(1, "Please choose a timeframe"),
  size: z.string().min(1, "Please choose a size"),
  quantity: z.string().min(1, "Please choose a quantity"),
  description: z
    .string()
    .min(10, "Please describe your project (min 10 chars)"),
});

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    timeframe: "",
    size: "",
    quantity: "",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (field: string, value: string) => {
    setForm((s) => ({ ...s, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
    setSuccess(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccess(null);
    try {
      quoteSchema.parse(form);
      // submit logic here (e.g., API call)
      setSuccess("Request submitted — we will contact you shortly.");
      setForm({
        name: "",
        email: "",
        phone: "",
        timeframe: "",
        size: "",
        quantity: "",
        description: "",
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach((e) => {
          const path = e.path[0] as string;
          fieldErrors[path] = e.message;
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ _form: "An unexpected error occurred" });
      }
    }
  };

  return (
    <section className="w-full bg-white px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-roboto-condensed text-[42px] font-bold text-[#222222] -tracking-[0.02em] leading-tight mb-8">
          REQUEST A QUOTE
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-6">
          {/* Name */}
          <div>
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                handleChange("name", (e.target as HTMLInputElement).value)
              }
            />
            {errors.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name}</p>
            )}
          </div>

          {/* E-mail */}
          <div>
            <Input
              type="email"
              placeholder="E-mail"
              value={form.email}
              onChange={(e) =>
                handleChange("email", (e.target as HTMLInputElement).value)
              }
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <Input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                handleChange("phone", (e.target as HTMLInputElement).value)
              }
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Time Frame */}
          <div>
            <Select
              value={form.timeframe}
              onValueChange={(v) => handleChange("timeframe", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose Time Frame" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-week">1 Week</SelectItem>
                <SelectItem value="2-weeks">2 Weeks</SelectItem>
                <SelectItem value="1-month">1 Month</SelectItem>
                <SelectItem value="3-months">3 Months</SelectItem>
              </SelectContent>
            </Select>
            {errors.timeframe && (
              <p className="text-sm text-red-500 mt-1">{errors.timeframe}</p>
            )}
          </div>

          {/* Size */}
          <div>
            <Select
              value={form.size}
              onValueChange={(v) => handleChange("size", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
              </SelectContent>
            </Select>
            {errors.size && (
              <p className="text-sm text-red-500 mt-1">{errors.size}</p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <Select
              value={form.quantity}
              onValueChange={(v) => handleChange("quantity", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose Quantity" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 5, 10, 25, 50, 100].map((q) => (
                  <SelectItem key={q} value={String(q)}>
                    {q}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.quantity && (
              <p className="text-sm text-red-500 mt-1">{errors.quantity}</p>
            )}
          </div>

          {/* Project Description */}
          <div>
            <Textarea
              placeholder="Please Describe Your Project*"
              rows={5}
              value={form.description}
              onChange={(e) =>
                handleChange(
                  "description",
                  (e.target as HTMLTextAreaElement).value
                )
              }
            />
            {errors.description && (
              <p className="text-sm text-red-500 mt-1">{errors.description}</p>
            )}
          </div>

          {/* legal */}
          <p className="text-sm text-[#222222]/70">
            By submitting this form you agree to our Terms of Service and
            Privacy Policy.
          </p>

          {/* submit */}
          <div>
            <Button
              type="submit"
              className="bg-[#1959AC] hover:bg-[#0546D2] text-white w-max"
            >
              Loerumipsum→
            </Button>
            {errors._form && (
              <p className="text-sm text-red-500 mt-2">{errors._form}</p>
            )}
            {success && (
              <p className="text-sm text-green-600 mt-2">{success}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
