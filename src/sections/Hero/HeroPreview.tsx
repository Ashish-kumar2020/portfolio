
import {
  Home,
  FileText,
  BookOpen,
  Code2,
  BrainCircuit,
  ChartNoAxesColumnIncreasing,
  Settings,
  Search,
  Bell,
  Play,
} from "lucide-react";

const sidebarItems = [
  { label: "Dashboard", icon: Home, active: true },
  { label: "Notes", icon: FileText },
  { label: "Topics", icon: BookOpen },
  { label: "Playground", icon: Code2 },
  { label: "Interview Mode", icon: BrainCircuit },
  { label: "Progress", icon: ChartNoAxesColumnIncreasing },
];

const stats = [
  { label: "Learning Progress", value: "72%" },
  { label: "Topics", value: "24" },
  { label: "Notes", value: "118" },
  { label: "Revisions", value: "36" },
];

const chartBars = [30, 42, 38, 52, 48, 65, 72, 80, 94];

export default function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-195">

      {/* Featured project label */}
      <div className="absolute -right-1 top-0 z-20 flex items-center gap-2 rounded-full border border-[#E8E0DA] bg-white px-3 py-2.5 shadow-sm sm:-right-2 sm:px-5 sm:py-3">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#71977A]" />

        <span className="whitespace-nowrap text-[10px] font-medium text-primary sm:text-xs">
          Featured project · DevAtlas
        </span>
      </div>

      {/* Laptop */}
      <div className="relative pt-9 sm:pt-12">

        {/* Laptop screen frame */}
        <div className="rounded-t-[18px] border-[6px] border-b-0 border-[#352C27] bg-[#352C27] p-1.25 shadow-[0_25px_50px_-25px_rgba(68,49,35,0.3)] sm:rounded-t-3xl sm:border-[9px] sm:border-b-0 sm:p-1.75">

          <div className="overflow-hidden rounded-t-[10px] bg-[#FCFAF8]">

            {/* Browser header */}
            <div className="flex h-9 items-center gap-2 border-b border-[#E9E3DE] px-3 sm:h-12 sm:px-5">

              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D8897D]" />
                <span className="h-2 w-2 rounded-full bg-[#DDBA7C]" />
                <span className="h-2 w-2 rounded-full bg-[#82A68C]" />
              </div>

              <span className="ml-3 text-[9px] font-medium text-muted sm:text-xs">
                DevAtlas — Dashboard
              </span>
            </div>

            {/* Dashboard layout */}
            <div className="grid min-h-72.5 grid-cols-[64px_minmax(0,1fr)] sm:min-h-85 sm:grid-cols-[120px_minmax(0,1fr)] lg:min-h-97.5 lg:grid-cols-[145px_minmax(0,1fr)]">

              {/* Sidebar */}
              <aside className="flex flex-col bg-surface p-2 sm:p-3 lg:p-4">

                {/* Brand */}
                <div className="mb-5 flex items-center justify-center gap-2 sm:mb-8 sm:justify-start">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white">
                    D
                  </div>

                  <span className="hidden text-sm font-semibold text-primary lg:block">
                    DevAtlas
                  </span>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {sidebarItems.map(({ label, icon: Icon, active }) => (
                    <div
                      key={label}
                      title={label}
                      className={`flex items-center justify-center gap-2 rounded-lg p-2.5 sm:justify-start ${
                        active
                          ? "bg-[#EDE1D8] text-primary"
                          : "text-muted"
                      }`}
                    >
                      <Icon size={15} className="shrink-0" />

                      <span className="hidden text-[10px] font-medium lg:block">
                        {label}
                      </span>
                    </div>
                  ))}
                </nav>

                {/* Settings */}
                <div className="mt-auto flex justify-center border-t border-[#E5DDD6] pt-4 sm:justify-start">
                  <Settings size={16} className="text-muted" />

                  <span className="ml-2 hidden text-[10px] text-muted lg:block">
                    Settings
                  </span>
                </div>
              </aside>

              {/* Main dashboard */}
              <div className="min-w-0 bg-[#FCFAF8] p-3 sm:p-4 lg:p-6">

                {/* Top navigation */}
                <div className="flex items-center gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#E9E3DE] bg-white px-2.5 py-2 sm:px-3">
                    <Search size={12} className="shrink-0 text-muted" />

                    <span className="truncate text-[8px] text-muted sm:text-[10px]">
                      Search topics, notes...
                    </span>
                  </div>

                  <Bell size={15} className="shrink-0 text-muted" />

                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDE0D6] text-[10px] font-semibold text-primary">
                    A
                  </div>
                </div>

                {/* Welcome */}
                <div className="mt-5 sm:mt-7">
                  <h3 className="text-xs font-semibold text-text sm:text-base">
                    Welcome back, Ashish 👋
                  </h3>

                  <p className="mt-1 text-[8px] text-muted sm:text-[10px]">
                    Continue your learning journey
                  </p>
                </div>

                {/* Statistics */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:grid-cols-4 sm:gap-2.5">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="min-w-0 rounded-lg border border-[#E9E3DE] bg-white p-2 sm:p-3"
                    >
                      <p className="text-base font-semibold text-primary sm:text-xl">
                        {stat.value}
                      </p>

                      <p className="mt-1 truncate text-[7px] text-muted sm:text-[9px]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Continue learning */}
                <div className="mt-5 sm:mt-7">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-semibold text-primary sm:text-sm">
                      Continue Learning
                    </h4>

                    <span className="text-[8px] text-secondary sm:text-[10px]">
                      View all →
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E9E3DE] bg-white p-2.5 sm:gap-3 sm:p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF4F4] text-[#25373A] sm:h-10 sm:w-10">
                      <Code2 size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9px] font-semibold text-primary sm:text-xs">
                        React Performance
                      </p>

                      <p className="mt-1 truncate text-[7px] text-muted sm:text-[9px]">
                        Next: Memoization & Rendering
                      </p>
                    </div>

                    <Play size={14} className="shrink-0 text-secondary" />
                  </div>
                </div>

                {/* Progress chart */}
                <div className="mt-5 sm:mt-7">
                  <h4 className="text-[10px] font-semibold text-primary sm:text-sm">
                    Your Progress
                  </h4>

                  <div className="mt-3 flex h-14 items-end gap-2 border-b border-[#E9E3DE] px-2 sm:h-20 sm:gap-3">
                    {chartBars.map((height, index) => (
                      <div
                        key={index}
                        className="flex flex-1 items-end justify-center"
                      >
                        <div
                          className="w-full max-w-5 rounded-t-sm bg-[#C7A995]"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Laptop base */}
        <div className="relative mx-[-5%] h-3 rounded-b-[50%] bg-[#C9B9AC] shadow-[0_8px_12px_-8px_rgba(68,49,35,0.4)] sm:h-4">
          <div className="mx-auto h-1 w-[20%] rounded-b-lg bg-[#A99789]" />
        </div>

      </div>
    </div>
  );
}
