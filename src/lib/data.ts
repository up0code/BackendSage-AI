import {
  Layers,
  Code,
  Database,
  ListTodo,
  Lock,
  ShoppingCart,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  Newspaper,
  BookOpen,
  Award,
  Trophy,
  Download,
  Video,
  Medal,
  Zap,
  Shield,
  Server,
  Star,
  Plus,
} from "lucide-react";

import type { Module, Project, ForumCategory, ForumThread, Badge, LeaderboardUser } from "@/lib/types";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#learning-path", label: "Learning" },
  { href: "#projects", label: "Projects" },
  { href: "#editor", label: "Code Editor" },
  { href: "#community", label: "Community" },
];

export const sidebarLinks = [
  { href: "#learning-path", label: "Learning Modules", icon: BookOpen },
  { href: "#progress", label: "Progress Tracker", icon: Code }, // placeholder
  { href: "#certificates", label: "Certificates", icon: Award },
  { href: "#challenges", label: "Daily Challenges", icon: Trophy },
  { href: "#resources", label: "Resources", icon: Download },
  { href: "#videos", label: "Video Tutorials", icon: Video },
  { href: "#community", label: "Community Forum", icon: MessageSquare },
  { href: "#leaderboard", label: "Leaderboard", icon: Medal },
];

export const quickActions = [
    { label: "Code Editor", icon: Code, href: "#editor" },
    { label: "New Project", icon: Plus, href: "#projects" },
    { label: "API Tester", icon: Zap, href: "#" },
];


export const modules: Module[] = [
  {
    id: "fundamentals",
    title: "Module 1: Fundamentals",
    icon: Layers,
    topics: [
      "What is Backend?",
      "HTTP/HTTPS Protocols",
      "REST API Concepts",
      "JSON Data Format",
      "CRUD Operations",
    ],
    progress: 20,
  },
  {
    id: "nodejs",
    title: "Module 2: Node.js & Express",
    icon: Code,
    topics: [
      "Setting up Node.js",
      "Express Framework",
      "Routing & Middleware",
      "Error Handling",
      "File Uploads",
    ],
    progress: 0,
  },
  {
    id: "databases",
    title: "Module 3: Databases",
    icon: Database,
    topics: [
      "MongoDB with Mongoose",
      "Firebase Firestore",
      "SQL Basics",
      "Database Design",
      "ORM/ODM Concepts",
    ],
    progress: 0,
  },
];

export const projects: Project[] = [
  {
    id: "todo-api",
    title: "Todo API",
    icon: ListTodo,
    description: "Build a REST API for a todo application with Express and MongoDB.",
    tags: ["Express", "MongoDB", "REST API"],
    image: { id: "1", url: "https://picsum.photos/seed/1/600/400", hint: "notebook checklist" },
  },
  {
    id: "auth-system",
    title: "Auth System",
    icon: Lock,
    description: "Complete authentication system with JWT, refresh tokens, and role-based access.",
    tags: ["JWT", "Authentication", "Security"],
    image: { id: "2", url: "https://picsum.photos/seed/2/600/400", hint: "digital lock" },
  },
  {
    id: "ecommerce-api",
    title: "E-commerce API",
    icon: ShoppingCart,
    description: "Full e-commerce backend with products, cart, orders, and payments.",
    tags: ["Stripe", "MongoDB", "Express"],
    image: { id: "3", url: "https://picsum.photos/seed/3/600/400", hint: "shopping cart" },
  },
  {
    id: "chat-app",
    title: "Real-time Chat",
    icon: MessageSquare,
    description: "WebSocket-based real-time chat application with rooms and notifications.",
    tags: ["WebSocket", "Socket.io", "Real-time"],
    image: { id: "4", url: "https://picsum.photos/seed/4/600/400", hint: "speech bubbles" },
  },
];

export const forumCategories: ForumCategory[] = [
    {
        id: "qa",
        title: "Q&A",
        icon: HelpCircle,
        description: "Get help with coding problems",
        threadCount: 1234,
    },
    {
        id: "projects",
        title: "Projects",
        icon: Lightbulb,
        description: "Share your projects and get feedback",
        threadCount: 567,
    },
    {
        id: "announcements",
        title: "Announcements",
        icon: Newspaper,
        description: "Latest updates and news",
        threadCount: 89,
    },
];

export const forumThreads: ForumThread[] = [
    {
        id: "1",
        title: "How to deploy Node.js app to Heroku?",
        author: "John Doe",
        postedAt: "2 hours ago",
        replyCount: 24,
    },
    {
        id: "2",
        title: "Mongoose vs Prisma - Which one to choose?",
        author: "Jane Smith",
        postedAt: "5 hours ago",
        replyCount: 42,
    },
    {
        id: "3",
        title: "Showcase: My new portfolio API",
        author: "Alex Ray",
        postedAt: "1 day ago",
        replyCount: 15,
    },
];

export const badges: Badge[] = [
    { id: "1", title: "First Code", icon: Code },
    { id: "2", title: "API Master", icon: Zap },
    { id: "3", title: "DB Wizard", icon: Database },
    { id: "4", title: "Security Pro", icon: Shield },
    { id: "5", title: "Server Guru", icon: Server },
    { id: "6", "title": "Perfect Score", icon: Star },
];

export const leaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Alice Johnson', xp: 5240, badges: 12 },
  { rank: 2, name: 'Bob Smith', xp: 4890, badges: 10 },
  { rank: 3, name: 'Carol Davis', xp: 4320, badges: 9 },
  { rank: 4, name: 'David Wilson', xp: 3980, badges: 8 },
  { rank: 5, name: 'Eva Brown', xp: 3650, badges: 7 },
];
