"use client"

import * as React from "react"
import { 
  Home, 
  User, 
  ShoppingCart, 
  Info, 
  Edit2, 
  Pointer, 
  IndianRupee, 
  Diamond, 
  MessageSquare, 
  ChartLine, 
  ChartPie, 
  Coins, 
  Package,
  Frame,
  PieChart,
  GalleryVerticalEnd,
  AudioWaveform,
  Command,
  Plus,
  PlusSquare,
  PenSquareIcon,
  User2,
  LineChart,
  LucideCoins
} from 'lucide-react';

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { title } from "process";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: Home,
    },
    {
      title: "Customers",
      url: "#",
      icon: User,
    },
    {
      title: "Customer Follow Up",
      url: "#",
      icon: PlusSquare,
    },
    {
      title: "Contact",
      url: "#",
      icon: User,
    },
    {
      title: "Contact Follow Up",
      url: "#",
      icon: PlusSquare,
    },
    {
      title: "Company Project",
      url: "#",
      icon: User,
    },
    {
      title: "Company Project Enquiry",
      url: "#",
      icon: Info,
    },
    {
      title: "Customer Enquiry",
      url: "#",
      icon: Info,
    },
    {
      title: "Schedules",
      url: "#",
      icon: PenSquareIcon,
    },
    {
      title: "Task",
      url: "#",
      icon: Pointer,
    },
    {
      title: "Masters",
      url: "#",
      icon: Diamond,
      items: [
        {
          title: "Campaign",
          url: "#",
        },
        {
          title: "Types",
          url: "#",
        },
        {
          title: "Customer Subtype",
          url: "#",
        },
        {
          title: "City",
          url: "#",
        },
        {
          title: "Locations",
          url: "#",
        },
        {
          title: "Facilities",
          url: "#",
        },
        {
          title: "Amenities",
          url: "#",
        },
        {
          title: "Builder Sliders",
          url: "#",
        },
        {
          title: "Fuctional Areas",
          url: "#",
        },
        {
          title: "Industries",
          url: "#",
        },
        {
          title: "ROles",
          url: "#",
        },
        {
          title: "Contact Campaign",
          url: "#",
        },
        {
          title: "Contact Type",
          url: "#",
        },
        {
          title: "References",
          url: "#",
        },
        {
          title: "Expenses",
          url: "#",
        },
        {
          title: "Incomes",
          url: "#",
        },
        {
          title: "Status Type",
          url: "#",
        },
        {
          title: "Payment Methods",
          url: "#",
        },
        {
          title: "Sms Templates",
          url: "#",
        },
        {
          title: "Mail Templates",
          url: "#",
        },
        {
          title: "Whatsapp Templates",
          url: "#",
        },

      ],
    },
    {
      title: "Financial",
      url: "#",
      icon: IndianRupee,
      items: [
        {
          title: "Income Marketings",
          url: "#",
        },
        {
          title: "Expense Marketings",
          url: "#",
        },
      ],
    },
    {
      title: "Requirments",
      url: "#",
      icon: Home,
    },
    {
      title: "Favourites",
      url: "#",
      icon: Home,
    },
    {
      title: "E-commerce",
      url: "#",
      icon: ShoppingCart,
      items: [
        {
          title: "Dashboard",
          url: "#",
        },
        {
          title: "Category",
          url: "#",
        },
        {
          title: "Sub Category",
          url: "#",
        },
        {
          title: "Products",
          url: "#",
        },
        {
          title: "Orders",
          url: "#"
        }
      ],
    },
    {
      title: "Users",
      url: "#",
      icon: User2,
    },
    {
      title: "Customer Import",
      url: "#",
      icon: MessageSquare,
    },
    {
      title: "Contact Import",
      url: "#",
      icon: MessageSquare,
    },
    {
      title: "Customer Report",
      url: "#",
      icon: LineChart,
    },
    {
      title: "Contact Report",
      url: "#",
      icon: LineChart,
    },
    {
      title: "Database Manager",
      url: "#",
      icon: LucideCoins,
    },
  ],
  
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      
      <SidebarRail />
    </Sidebar>
  )
}
