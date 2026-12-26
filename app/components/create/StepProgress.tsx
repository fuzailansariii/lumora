"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  {
    number: 1,
    label: "Cover",
    href: "/create/cover",
  },
  {
    number: 2,
    label: "Layout",
    href: "/create/layout",
  },
  {
    number: 3,
    label: "Format",
    href: "/create/format",
  },
  {
    number: 4,
    label: "Photos",
    href: "/create/photos",
  },
  {
    number: 5,
    label: "Preview",
    href: "/create/preview",
  },
  {
    number: 6,
    label: "Checkout",
    href: "/create/checkout",
  },
];

export default function StepProgress() {
  const pathname = usePathname();

  const currentIndex = steps.findIndex(
    (step) => pathname === step.href
  );

  return (
    <div className="border-b border-[#1A1A2E]/10 bg-[#F9F8F4]">
      <div className="mx-auto max-w-7xl overflow-x-auto px-6">
        <div className="flex min-w-max items-center justify-center py-5">

          {steps.map((step, index) => {
            const isActive = index === currentIndex;
            const isCompleted = index < currentIndex;

            return (
              <div
                key={step.label}
                className="flex items-center"
              >

                <Link
                  href={step.href}
                  className="group flex items-center gap-2"
                >

                  <span
                    className={`
                      flex h-7 w-7 items-center justify-center rounded-full
                      text-[10px] font-medium transition
                      ${
                        isActive
                          ? "bg-[#1A1A2E] text-white"
                          : isCompleted
                            ? "bg-[#C9A96E] text-white"
                            : "border border-[#1A1A2E]/20 text-[#1A1A2E]/45"
                      }
                    `}
                  >
                    {isCompleted ? "✓" : step.number}
                  </span>

                  <span
                    className={`
                      text-[10px] uppercase tracking-[0.15em]
                      ${
                        isActive
                          ? "text-[#1A1A2E]"
                          : "text-[#1A1A2E]/45"
                      }
                    `}
                  >
                    {step.label}
                  </span>

                </Link>

                {index < steps.length - 1 && (
                  <div
                    className={`
                      mx-4 h-px w-8
                      ${
                        index < currentIndex
                          ? "bg-[#C9A96E]"
                          : "bg-[#1A1A2E]/10"
                      }
                    `}
                  />
                )}

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}