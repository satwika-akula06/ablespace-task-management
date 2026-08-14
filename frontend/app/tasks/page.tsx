"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Search,
  SlidersHorizontal,
  Filter,
  Plus,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Calendar,
  Tag,
  X,
} from "lucide-react";
import { FieldsPopover } from "@/components/layout/FieldsPopover";

interface ListTaskItem {
  id: string;
  task: string;
  priority: "High" | "Low" | "Medium";
  memberType: "avatar" | "cn" | "plus";
  avatarUrl?: string;
  dueDate: string;
}

interface ListSection {
  id: string;
  title: string;
  expanded: boolean;
  tasks: ListTaskItem[];
}

interface DemoBoardTask {
  id: string;
  title: string;
  member: string;
  avatar: string;
  dueDate?: string;
  tags?: string[];
}

interface BoardColumn {
  id: string;
  title: string;
  count: number;
  tasks: DemoBoardTask[];
}

// Priority 3-bar signal strength icon matching Figma Screenshot 5
function PriorityBadge({ level }: { level: "High" | "Low" | "Medium" }) {
  if (level === "High") {
    return (
      <div className="flex items-center gap-1.5 text-[#EF4444] dark:text-rose-400">
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16">
          <rect x="2" y="10" width="2.5" height="4" rx="0.5" />
          <rect x="6.5" y="6" width="2.5" height="8" rx="0.5" />
          <rect x="11" y="2" width="2.5" height="12" rx="0.5" />
        </svg>
        <span className="text-[13px] font-medium leading-none">High</span>
      </div>
    );
  }
  if (level === "Medium") {
    return (
      <div className="flex items-center gap-1.5 text-[#F59E0B] dark:text-amber-400">
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16">
          <rect x="2" y="10" width="2.5" height="4" rx="0.5" />
          <rect x="6.5" y="6" width="2.5" height="8" rx="0.5" />
          <rect x="11" y="2" width="2.5" height="12" rx="0.5" opacity="0.3" />
        </svg>
        <span className="text-[13px] font-medium leading-none">Medium</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 text-[#94A3B8] dark:text-slate-400">
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16">
        <rect x="2" y="10" width="2.5" height="4" rx="0.5" />
        <rect x="6.5" y="6" width="2.5" height="8" rx="0.5" opacity="0.3" />
        <rect x="11" y="2" width="2.5" height="12" rx="0.5" opacity="0.3" />
      </svg>
      <span className="text-[13px] font-medium leading-none">Low</span>
    </div>
  );
}

const INITIAL_BOARD_COLUMNS: BoardColumn[] = [
  {
    id: "to-do",
    title: "To Do",
    count: 3,
    tasks: [
      {
        id: "task-1",
        title: "Write API Documentation",
        member: "Admin",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "29 Jul",
        tags: ["Deployment", "Deployment"],
      },
      {
        id: "task-2",
        title: "Implement Search Function",
        member: "Admin",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "29 Jul",
        tags: ["Deployment", "Deployment"],
      },
      {
        id: "task-3",
        title: "Deploy to Production",
        member: "Admin",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "29 Jul",
        tags: ["Deployment", "Deployment"],
      },
    ],
  },
  {
    id: "doing",
    title: "Doing",
    count: 2,
    tasks: [
      {
        id: "task-4",
        title: "Code Review Completed",
        member: "Admin",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "29 Jul",
        tags: ["Deployment", "Deployment"],
      },
      {
        id: "task-5",
        title: "Design Mockups Finalized",
        member: "Admin",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "29 Jul",
        tags: ["Deployment", "Deployment"],
      },
    ],
  },
  {
    id: "completed",
    title: "Completed",
    count: 3,
    tasks: [
      {
        id: "task-6",
        title: "Feature Testing Passed",
        member: "QA Team",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        dueDate: "30 Jul",
        tags: ["Testing", "Passed"],
      },
      {
        id: "task-7",
        title: "UI Design Updated",
        member: "Designer",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        dueDate: "31 Jul",
        tags: ["Design", "Updated"],
      },
      {
        id: "task-8",
        title: "Security Audit Scheduled",
        member: "Security",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
        dueDate: "01 Aug",
        tags: ["Audit", "Scheduled"],
      },
    ],
  },
  {
    id: "on-hold",
    title: "On Hold",
    count: 4,
    tasks: [
      {
        id: "task-9",
        title: "UI Review",
        member: "Design Team",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        tags: ["Design", "Review"],
      },
      {
        id: "task-10",
        title: "Backend Dev",
        member: "Dev Team",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        tags: ["Backend", "Develop"],
      },
      {
        id: "task-11",
        title: "User Feedback",
        member: "Product",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        tags: ["Product", "Research"],
      },
      {
        id: "task-12",
        title: "Performance Engine",
        member: "Engine",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
        tags: ["Engine", "Optima"],
      },
    ],
  },
];

const INITIAL_LIST_SECTIONS: ListSection[] = [
  {
    id: "to-do",
    title: "To Do",
    expanded: true,
    tasks: [
      {
        id: "t1",
        task: "Design Homepage",
        priority: "High",
        memberType: "avatar",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "12 Sep 2026",
      },
      {
        id: "t2",
        task: "Develop Login Feature",
        priority: "Low",
        memberType: "cn",
        dueDate: "15 Sep 2026",
      },
      {
        id: "t3",
        task: "Test Payment Gateway",
        priority: "Medium",
        memberType: "plus",
        dueDate: "18 Sep 2026",
      },
    ],
  },
  {
    id: "doing",
    title: "Doing",
    expanded: true,
    tasks: [
      {
        id: "t4",
        task: "Design Homepage",
        priority: "High",
        memberType: "avatar",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "12 Sep 2026",
      },
      {
        id: "t5",
        task: "Develop Login Feature",
        priority: "Low",
        memberType: "cn",
        dueDate: "15 Sep 2026",
      },
      {
        id: "t6",
        task: "Test Payment Gateway",
        priority: "Medium",
        memberType: "plus",
        dueDate: "18 Sep 2026",
      },
    ],
  },
  {
    id: "completed",
    title: "Completed",
    expanded: true,
    tasks: [
      {
        id: "t7",
        task: "Design Homepage",
        priority: "High",
        memberType: "avatar",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        dueDate: "12 Sep 2026",
      },
      {
        id: "t8",
        task: "Develop Login Feature",
        priority: "Low",
        memberType: "cn",
        dueDate: "15 Sep 2026",
      },
      {
        id: "t9",
        task: "Test Payment Gateway",
        priority: "Medium",
        memberType: "plus",
        dueDate: "18 Sep 2026",
      },
    ],
  },
];

export default function TasksPage() {
  const [viewMode, setViewMode] = useState<"board" | "list">("list");
  const [isFieldsOpen, setIsFieldsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // Search input toggle state (Requirement 5)
  const [searchQuery, setSearchQuery] = useState("");
  const [sections, setSections] = useState<ListSection[]>(INITIAL_LIST_SECTIONS);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, expanded: !sec.expanded } : sec))
    );
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <AppShell>
      {/* Main Content Area */}
      <div className="flex flex-col gap-4 p-4 min-w-0">
        {/* TASKS TITLE ROW (Title on left, Action controls on right) */}
        <div className="flex items-center justify-between gap-4 w-full">
          {/* Left: Tasks Title */}
          <h1 className="text-[20px] font-bold tracking-tight text-[#0A0A0A] dark:text-foreground">
            Tasks
          </h1>

          {/* Right Toolbar Controls */}
          <div className="flex items-center gap-2">
            {/* SEARCH CONTROL (Requirement 5: Icon-only button initially; expands to 373px input on click) */}
            {!isSearchOpen ? (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-border bg-card text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-muted transition-colors shadow-xs"
                title="Search tasks"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex h-[32px] w-[373px] max-w-[373px] items-center gap-1.5 rounded-[4px] border border-[#E5E5E5] dark:border-border bg-white dark:bg-card px-3 py-2 shadow-xs focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all animate-in fade-in-50">
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  title="Close search"
                  className="text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground"
                >
                  <Search className="h-3.5 w-3.5 shrink-0" />
                </button>
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-full bg-transparent text-[13px] text-[#0A0A0A] dark:text-foreground placeholder-[#737373] focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ) : (
                  <kbd className="rounded border border-[#E5E5E5] dark:border-border bg-[#FAFAFA] dark:bg-muted px-1.5 py-0.5 text-[10px] text-[#737373] font-mono shrink-0">
                    ⌘F
                  </kbd>
                )}
              </div>
            )}

            {/* Fields Dropdown Toggle & Popover */}
            <div className="relative">
              <button
                onClick={() => setIsFieldsOpen((prev) => !prev)}
                className="flex h-8 items-center gap-1.5 rounded-md border border-[#E5E5E5] dark:border-border bg-card px-2.5 text-[12px] font-medium text-[#0A0A0A] dark:text-foreground hover:bg-muted transition-colors shadow-xs"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#737373]" />
                <span>Fields</span>
              </button>

              <FieldsPopover
                isOpen={isFieldsOpen}
                onClose={() => setIsFieldsOpen(false)}
                viewMode={viewMode}
                onViewModeChange={(mode) => setViewMode(mode)}
              />
            </div>

            {/* Filter Button */}
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-border bg-card text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-muted transition-colors shadow-xs"
              title="Filter tasks"
            >
              <Filter className="h-3.5 w-3.5" />
            </button>

            {/* Add Task Primary Action Button */}
            <button className="flex h-8 items-center gap-1.5 rounded-md bg-[#171717] dark:bg-primary px-3 text-[12px] font-medium text-[#FAFAFA] dark:text-primary-foreground hover:bg-[#171717]/90 dark:hover:bg-primary/90 shadow-xs transition-colors">
              <Plus className="h-3.5 w-3.5" />
              <span>Add Task</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LIST VIEW (With Dynamic Search Filtering) */}
        {/* ========================================================================= */}
        {viewMode === "list" && (
          <div className="flex flex-col gap-6 w-full max-w-full">
            {sections.map((section) => {
              // Filter task rows dynamically based on searchQuery matching task name
              const filteredTasks = section.tasks.filter((t) =>
                t.task.toLowerCase().includes(searchQuery.trim().toLowerCase())
              );

              return (
                <div key={section.id} className="flex flex-col gap-2 w-full">
                  {/* Section Header (Chevron + Title) */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="flex items-center gap-1.5 text-[14px] font-semibold text-[#0A0A0A] dark:text-foreground hover:opacity-80 transition-opacity w-fit py-0.5"
                  >
                    {section.expanded ? (
                      <ChevronDown className="h-4 w-4 text-[#0A0A0A] dark:text-foreground" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#0A0A0A] dark:text-foreground" />
                    )}
                    <span>{section.title}</span>
                  </button>

                  {/* Section Table Container */}
                  {section.expanded && (
                    <div className="w-full rounded-lg border border-[#E5E5E5] dark:border-border bg-white dark:bg-card overflow-hidden shadow-xs">
                      <div className="w-full overflow-x-auto">
                        <table className="w-full border-collapse text-left text-[14px]">
                          {/* Table Header Row (Figma specs: Height 48px, Weight Medium 500, Size 14px, #171717, bg #FAFAFA) */}
                          <thead>
                            <tr className="border-b border-[#E5E5E5] dark:border-border bg-[#FAFAFA] dark:bg-muted/40 text-[14px] font-medium text-[#171717] dark:text-foreground h-[48px] align-middle">
                              {/* Task Column */}
                              <th className="w-[469px] min-w-[280px] px-4 font-medium text-[#171717] dark:text-foreground align-middle">
                                Task
                              </th>
                              {/* Priority Column */}
                              <th className="w-[120.75px] min-w-[100px] px-3 font-medium text-[#171717] dark:text-foreground align-middle">
                                Priority
                              </th>
                              {/* Members Column */}
                              <th className="w-[120.75px] min-w-[100px] px-3 font-medium text-[#171717] dark:text-foreground align-middle">
                                Members
                              </th>
                              {/* Due Date Column */}
                              <th className="w-[120.75px] min-w-[100px] px-3 font-medium text-[#171717] dark:text-foreground align-middle">
                                Due Date
                              </th>
                              {/* Actions Column */}
                              <th className="w-[120.75px] min-w-[80px] px-3 text-center font-medium text-[#171717] dark:text-foreground align-middle">
                                Actions
                              </th>
                            </tr>
                          </thead>

                          {/* Table Body Rows */}
                          <tbody className="divide-y divide-[#E5E5E5] dark:divide-border">
                            {filteredTasks.map((task) => (
                              <tr
                                key={task.id}
                                className="h-11 hover:bg-[#FAFAFA] dark:hover:bg-muted/30 transition-colors"
                              >
                                {/* Task Name Cell */}
                                <td className="px-4 font-medium text-[14px] text-[#171717] dark:text-foreground align-middle">
                                  {task.task}
                                </td>

                                {/* Priority Cell */}
                                <td className="px-3 align-middle">
                                  <PriorityBadge level={task.priority} />
                                </td>

                                {/* Members Cell */}
                                <td className="px-3 align-middle">
                                  {task.memberType === "avatar" && (
                                    <img
                                      src={task.avatarUrl}
                                      alt="Member avatar"
                                      className="h-5 w-5 rounded-full object-cover ring-1 ring-border"
                                    />
                                  )}
                                  {task.memberType === "cn" && (
                                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E5E5E5] dark:bg-muted text-[10px] font-semibold text-[#0A0A0A] dark:text-foreground">
                                      CN
                                    </div>
                                  )}
                                  {task.memberType === "plus" && (
                                    <div className="flex h-5 w-5 items-center justify-center rounded-full border border-dashed border-[#CBD5E1] dark:border-border text-[11px] text-[#737373]">
                                      +
                                    </div>
                                  )}
                                </td>

                                {/* Due Date Cell */}
                                <td className="px-3 text-[13px] font-normal text-[#737373] dark:text-muted-foreground align-middle">
                                  {task.dueDate}
                                </td>

                                {/* Actions Cell */}
                                <td className="px-3 text-center align-middle">
                                  <button className="p-1 rounded-md text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-muted transition-colors">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}

                            {/* Empty state if search returns zero matching task rows */}
                            {filteredTasks.length === 0 && (
                              <tr>
                                <td colSpan={5} className="px-4 py-3 text-center text-xs text-[#737373] dark:text-muted-foreground">
                                  No tasks matching &quot;{searchQuery}&quot;
                                </td>
                              </tr>
                            )}

                            {/* Bottom Table Row: + Add Task */}
                            <tr className="h-10 border-t border-[#E5E5E5] dark:border-border bg-white dark:bg-card">
                              <td colSpan={5} className="px-4">
                                <button className="flex items-center gap-1.5 text-[12px] font-medium text-[#737373] dark:text-muted-foreground hover:text-[#0A0A0A] dark:hover:text-foreground transition-colors">
                                  <Plus className="h-3.5 w-3.5" />
                                  <span>Add Task</span>
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ========================================================================= */}
        {/* BOARD VIEW */}
        {/* ========================================================================= */}
        {viewMode === "board" && (
          <div className="flex gap-4 overflow-x-auto pb-6 pt-1 snap-x snap-mandatory">
            {INITIAL_BOARD_COLUMNS.map((column) => {
              const filteredBoardTasks = column.tasks.filter((t) =>
                t.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
              );

              return (
                <div
                  key={column.id}
                  className="flex w-[280px] min-w-[280px] max-w-[280px] flex-col gap-3 rounded-xl bg-[#FAFAFA] dark:bg-card/50 p-3 border border-[#E5E5E5]/80 dark:border-border shrink-0 snap-start"
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold text-[#0A0A0A] dark:text-foreground">
                        {column.title}
                      </span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E5E5E5] dark:bg-muted text-[11px] font-medium text-[#737373] dark:text-muted-foreground">
                        {filteredBoardTasks.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1 rounded-md text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-muted transition-colors">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button className="p-1 rounded-md text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-muted transition-colors">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Task Cards Stack */}
                  <div className="flex flex-col gap-2.5">
                    {filteredBoardTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex flex-col gap-3 rounded-lg border border-[#E5E5E5] dark:border-border bg-white dark:bg-card p-3.5 shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
                      >
                        <h3 className="text-[13px] font-semibold text-[#0A0A0A] dark:text-foreground leading-snug group-hover:text-primary transition-colors">
                          {task.title}
                        </h3>

                        <div className="flex items-center justify-between text-[11px] text-[#737373] dark:text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={task.avatar}
                              alt={task.member}
                              className="h-4 w-4 rounded-full object-cover ring-1 ring-border"
                            />
                            <span className="font-medium text-[#0A0A0A] dark:text-foreground">
                              {task.member}
                            </span>
                          </div>

                          {task.dueDate && (
                            <div className="flex items-center gap-1 rounded-md bg-rose-50 dark:bg-rose-950/30 px-1.5 py-0.5 text-rose-600 dark:text-rose-400 border border-rose-200/60 dark:border-rose-900/40 font-medium text-[10px]">
                              <Calendar className="h-3 w-3" />
                              <span>{task.dueDate}</span>
                            </div>
                          )}
                        </div>

                        {task.tags && task.tags.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {task.tags.map((tag, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-1 rounded-md bg-[#FAFAFA] dark:bg-muted px-2 py-0.5 text-[10px] font-medium text-[#737373] dark:text-muted-foreground border border-[#E5E5E5] dark:border-border"
                              >
                                <Tag className="h-2.5 w-2.5" />
                                <span>{tag}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    {filteredBoardTasks.length === 0 && (
                      <div className="p-4 text-center text-xs text-[#737373] dark:text-muted-foreground">
                        No matching tasks
                      </div>
                    )}
                  </div>

                  {/* Column Footer */}
                  <button className="flex items-center gap-1.5 rounded-lg p-2 text-[12px] font-medium text-[#737373] dark:text-muted-foreground hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-white/80 dark:hover:bg-muted transition-colors mt-1">
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Task</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
