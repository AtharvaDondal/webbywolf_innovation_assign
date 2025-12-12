"use client";
import React, { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Input } from "@/components/ui/input";

export default function HeroSection() {
  const emailSchema = z.object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
  });

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    try {
      emailSchema.parse({ email });
      setError(null);
      setSuccess("Thanks! We'll be in touch.");
      setEmail("");
    } catch (err) {
      // zod error
      if (err instanceof z.ZodError) {
        setError(err.issues[0]?.message ?? "Invalid input");
      } else {
        setError("Invalid input");
      }
    }
  };
  return (
    <section className="w-full bg-white">
      {/* ------ NAVBAR ------ */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <span className="text-[#1959AC] font-bold text-2xl">LOGO</span>
          <span className="hidden sm:block text-sm text-[#222222]">
            Lorem Ipsum y
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6 text-[#222222]">
          <a href="#" className="hover:text-[#0546D2] transition-colors">
            Lorem Ipsumy
          </a>
          <a href="#" className="hover:text-[#0546D2] transition-colors">
            Lorem Ipsumy
          </a>
          <a href="#" className="hover:text-[#0546D2] transition-colors">
            Lorem Ipsumy
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a href="#" className="text-[#1959AC] font-semibold hover:underline">
            SignIn
          </a>
          <Button className="bg-[#1959AC] hover:bg-[#0546D2] text-white">
            Submit →
          </Button>
        </div>
      </header>

      {/* ------ HERO CONTENT ------ */}
      <div className="max-w-7xl mx-auto px-6 pb-24 pt-12 grid md:grid-cols-2 gap-10 items-center">
        {/* Left copy */}
        <div className="flex flex-col gap-6">
          <h1 className="font-roboto-condensed text-[42px] leading-tight font-bold text-[#222222] -tracking-[0.02em]">
            Lorem ipsum dolor
            <br />
            sit amet
          </h1>

          <p className="font-inter text-[20px] leading-relaxed text-[#222222] -tracking-[0.02em]">
            Lorem ipsum dolor sit amet consectetur. Enim netus cras congue quis
            elit socis. Sed mi rhoncus id habitant. In urna tellus nisi platea
            morbi libero imperdiet neque. Justo suspendisse tristique posuere
            quis eget viverra. Nunc euismod ultrices etiam nulla habitasse.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <Input
                value={email}
                onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
                placeholder="Enter your email"
                aria-label="Email address"
              />
              <Button
                type="submit"
                className="bg-[#1959AC] hover:bg-[#0546D2] text-white"
              >
                Submit →
              </Button>
            </div>
            <div>
              {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
              {success && (
                <p className="text-sm text-green-600 mt-1">{success}</p>
              )}
            </div>
          </form>
          <div>
            <Image
              src="/verify.png"
              alt="Secure icon"
              width={24}
              height={24}
              className="inline-block mr-2"
            />
            <span className="text-sm text-[#222222]/70">
              No creditcardrequired!
            </span>
          </div>
        </div>

        {/* Right image placeholder */}
        {/* Right image with pentagon clip */}
        <div className="relative w-full h-[320px] md:h-[400px]">
          <Image
            src="/first.png"
            alt="Hero image"
            fill // makes it cover the parent
            className="object-cover rounded-r-2xl"
            style={{
              clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
