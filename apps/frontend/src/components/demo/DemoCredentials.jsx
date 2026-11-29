"use client";

// Demo-only: shows the seeded demo logins on the auth pages. Renders nothing
// unless NEXT_PUBLIC_DEMO_MODE=true. To remove the demo entirely, delete this
// file and its import/usage in components/layout/AuthLayout.jsx.

// HOOKS
import { useState } from "react";
import { useToast } from "@/hooks";

// STYLE
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// ASSETS
import { LogIn, Loader2 } from "lucide-react";
import axios from "axios";

const DEMO_ACCOUNTS = [
  { label: "Doctor", value: "sachintwotwo222222@gmail.com" },
  { label: "Patient", value: "jinkazamaking34@gmail.com" },
];

export default function DemoCredentials() {
  const [loadingRole, setLoadingRole] = useState(null);
  const toast = useToast();

  const handleInstantLogin = async (email, roleLabel) => {
    try {
      setLoadingRole(roleLabel);
      const apiUrl = process.env.NEXT_PUBLIC_API_V1_URL || "http://localhost:8000/v1";
      const { data } = await axios.get(`${apiUrl}/auth/demo-token?email=${encodeURIComponent(email)}`);
      if (data?.url) {
        window.location.href = data.url;
      } else {
        toast("Could not get sign-in ticket", "error");
      }
    } catch (err) {
      toast(err?.response?.data?.message || "Failed to generate instant login token", "error");
    } finally {
      setLoadingRole(null);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="sm"
          className="rounded-full bg-primary-600 text-white shadow-md hover:bg-primary-700 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold"
          aria-label="Quick Demo Login"
        >
          <LogIn className="h-3.5 w-3.5" />
          <span>Quick Login</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[calc(100vw-2rem)] max-w-[380px] p-4 bg-white shadow-xl rounded-xl border border-gray-100"
      >
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-gray-900 text-sm">
              Instant 1-Click Login (Bypasses OTP)
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Select an account to sign in immediately without OTP verification.
            </p>
          </div>

          <div className="space-y-2 pt-1">
            {DEMO_ACCOUNTS.map((account) => (
              <div
                key={account.label}
                className="flex items-center justify-between gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100"
              >
                <div className="min-w-0 pr-1">
                  <div className="text-xs font-bold text-gray-800">{account.label}</div>
                  <div className="text-xs text-gray-500 truncate">{account.value}</div>
                </div>
                <Button
                  size="sm"
                  variant="default"
                  disabled={loadingRole === account.label}
                  onClick={() => handleInstantLogin(account.value, account.label)}
                  className="h-7 text-xs px-2.5 shrink-0 bg-primary-600 hover:bg-primary-700 text-white flex items-center gap-1"
                >
                  {loadingRole === account.label ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <LogIn className="h-3 w-3" />
                  )}
                  <span>Sign In</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
