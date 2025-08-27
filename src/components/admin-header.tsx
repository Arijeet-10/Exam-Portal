"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookOpenCheck, LogOut, User, Settings, PanelLeft } from "lucide-react";
import Link from "next/link";
import { AdminNav } from "./admin-nav";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export function AdminHeader() {
  const router = useRouter();
  const { toast } = useToast();
  const user = auth.currentUser; // Get the current user

  // Functional logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/"); // Redirect to login page after logout
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: "There was an issue logging you out. Please try again.",
      });
    }
  };

  return (
    // Use bg-card for a slight elevation and better padding
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-6">
      {/* LEFT SIDE: Logo and Desktop Navigation */}
      <div className="flex items-center gap-6">
        <Link
          href="/admin/exams"
          className="flex items-center gap-2"
        >
          <BookOpenCheck className="h-6 w-6 text-primary" />
          <span className="hidden font-bold text-lg sm:inline-block">
            Examplify
          </span>
        </Link>
        {/* Desktop navigation is hidden on mobile */}
        <div className="hidden md:block">
          <AdminNav />
        </div>
      </div>

      {/* RIGHT SIDE: Mobile Nav Trigger and User Menu */}
      <div className="flex items-center gap-4">
        {/* Mobile navigation trigger is hidden on desktop */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-4">
              <div className="mb-4 flex items-center gap-2 px-2">
                <BookOpenCheck className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Examplify</span>
              </div>
              <div className="border-b mb-4 -mx-4" />
              <AdminNav isMobile={true} />
            </SheetContent>
          </Sheet>
        </div>

        {/* User Dropdown Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src="/avatars/01.png" alt="Admin" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Admin</p>
                {/* Display user email if available */}
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || "admin@example.com"}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* Functional logout button */}
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}