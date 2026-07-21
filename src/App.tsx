import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  CheckCircle2,
  ClipboardList,
  GitBranch,
  LineChart as LineChartIcon,
  Map,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  completionTrend,
  journeyMetrics,
  recommendations,
  requirementCoverage,
  roadmapCandidates,
  stakeholderSignals,
  stepFriction,
} from "./data";

const barColors = ["#0f766e", "#334155", "#f59e0b", "#7c3aed", "#dc2626", "#2563eb"];

function toneClasses(tone: string) {
  if (tone === "teal") return "border-teal-200 bg-teal-50 text-teal-900";
  if (tone === "rose") return "border-rose-200 bg-rose-50 text-rose-900";
  if (tone === "indigo") return "border-indigo-200 bg-indigo-50 text-indigo-900";
  return "border-amber-200 bg-amber-50 text-amber-900";
}

function App() {
  return (
    <main className="studio-shell">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-lg border bg-white/88 p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Banknote className="h-3.5 w-3.5" />
                Financial-services PM studio
              </Badge>
              <Badge variant="outline">Requirements</Badge>
              <Badge variant="outline">Journeys</Badge>
              <Badge variant="outline">Roadmap</Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
              Financial Journey Requirements Studio
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-700">
              A product decision workbench for translating stakeholder requirements, journey friction, and financial
              product controls into a sequenced roadmap.
            </p>
          </div>
          <div className="grid min-w-[240px] gap-3 rounded-md border bg-slate-50 p-4">
            <span className="text-sm font-medium text-slate-600">Scenario filter</span>
            <Select defaultValue="all">
              <SelectTrigger aria-label="Scenario filter">
                <SelectValue placeholder="Select segment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All product journeys</SelectItem>
                <SelectItem value="consumer">Consumer onboarding</SelectItem>
                <SelectItem value="small-business">Small business setup</SelectItem>
                <SelectItem value="advisor">Advisor-assisted servicing</SelectItem>
              </SelectContent>
            </Select>
            <Button className="gap-2">
              Inspect recommendations
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <Tabs defaultValue="Overview" className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-lg bg-slate-200/70 p-1 md:grid-cols-5">
            <TabsTrigger value="Overview">Overview</TabsTrigger>
            <TabsTrigger value="Journey">Journey</TabsTrigger>
            <TabsTrigger value="Requirements">Requirements</TabsTrigger>
            <TabsTrigger value="Roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="Methodology">Methodology</TabsTrigger>
          </TabsList>

          <TabsContent value="Overview" className="mt-5 space-y-5">
            <div className="grid metric-grid gap-4">
              {journeyMetrics.map((metric) => (
                <Card key={metric.label} className={`border ${toneClasses(metric.tone)}`}>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-current/75">{metric.label}</CardDescription>
                    <CardTitle className="text-3xl">{metric.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-current/80">{metric.delta}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChartIcon className="h-5 w-5 text-teal-700" />
                    Journey completion trend
                  </CardTitle>
                  <CardDescription>Weekly completion by financial-product journey segment.</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={completionTrend} margin={{ left: 0, right: 18, top: 8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#d9e2ea" />
                      <XAxis dataKey="week" stroke="#475569" />
                      <YAxis stroke="#475569" domain={[45, 80]} />
                      <ChartTooltip />
                      <Line type="monotone" dataKey="consumer" stroke="#0f766e" strokeWidth={3} dot={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="smallBusiness" stroke="#7c3aed" strokeWidth={3} dot={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="advisor" stroke="#f59e0b" strokeWidth={3} dot={false} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-teal-700" />
                    Stakeholder map
                  </CardTitle>
                  <CardDescription>Discovery inputs are framed by decision owner, not only by user type.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {stakeholderSignals.slice(0, 4).map((signal) => (
                    <div key={signal.role} className="rounded-md border bg-slate-50 p-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-slate-900">{signal.role}</span>
                        <Badge variant={signal.priority === "High" ? "default" : "secondary"}>{signal.priority}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">{signal.need}</p>
                      <Progress value={signal.evidence} className="mt-3 h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="Journey" className="mt-5 space-y-5">
            <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-teal-700" />
                    Journey friction
                  </CardTitle>
                  <CardDescription>Effort scores show where UX clarity and functionality need PM attention.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {stepFriction.map((row) => (
                    <div key={row.step} className="rounded-md border p-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-slate-900">{row.step}</span>
                        <span className="text-sm text-slate-600">{row.completion}% complete</span>
                      </div>
                      <Progress value={row.effort} className="mt-3 h-2" />
                      <p className="mt-2 text-xs text-slate-500">{row.escalations} escalation signals per synthetic cohort</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Completion versus customer effort</CardTitle>
                  <CardDescription>High effort with lower completion becomes a discovery target.</CardDescription>
                </CardHeader>
                <CardContent className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stepFriction} margin={{ left: 4, right: 18, top: 8, bottom: 54 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#d9e2ea" />
                      <XAxis dataKey="step" angle={-18} textAnchor="end" interval={0} stroke="#475569" />
                      <YAxis stroke="#475569" />
                      <ChartTooltip />
                      <Bar dataKey="effort" name="Effort score" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                        {stepFriction.map((entry, index) => (
                          <Cell key={entry.step} fill={barColors[index % barColors.length]} />
                        ))}
                      </Bar>
                      <Bar dataKey="completion" name="Completion rate" fill="#94a3b8" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="Requirements" className="mt-5 space-y-5">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-teal-700" />
                  Requirement traceability
                </CardTitle>
                <CardDescription>Launch readiness depends on tying requirements to journeys, controls, and acceptance criteria.</CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-slate-600">
                      <th className="py-3 pr-4 font-medium">Category</th>
                      <th className="py-3 pr-4 font-medium">Must-have</th>
                      <th className="py-3 pr-4 font-medium">Traced</th>
                      <th className="py-3 pr-4 font-medium">Open</th>
                      <th className="py-3 pr-4 font-medium">Coverage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requirementCoverage.map((row) => {
                      const coverage = Math.round((row.traced / row.mustHave) * 100);
                      return (
                        <tr key={row.category} className="border-b last:border-0">
                          <td className="py-4 pr-4 font-medium text-slate-900">{row.category}</td>
                          <td className="py-4 pr-4">{row.mustHave}</td>
                          <td className="py-4 pr-4">{row.traced}</td>
                          <td className="py-4 pr-4">
                            <Badge variant={row.open ? "secondary" : "default"}>{row.open}</Badge>
                          </td>
                          <td className="py-4 pr-4">
                            <div className="flex min-w-[160px] items-center gap-3">
                              <Progress value={coverage} className="h-2" />
                              <span>{coverage}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="Roadmap" className="mt-5 space-y-5">
            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5 text-teal-700" />
                    Priority board
                  </CardTitle>
                  <CardDescription>Roadmap ranking balances reach, evidence, confidence, effort, and control risk.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {roadmapCandidates.map((item) => (
                    <div key={item.id} className="rounded-md border bg-white p-4">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold text-slate-950">{item.name}</p>
                          <p className="text-sm text-slate-600">{item.segment}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{item.metric}</Badge>
                          <Badge>{item.score}</Badge>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-700">{item.rationale}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommendation stack</CardTitle>
                  <CardDescription>Each next step names the tradeoff and the metric to watch.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recommendations.map((item, index) => (
                    <div key={item} className="flex gap-3 rounded-md border bg-slate-50 p-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-teal-700 text-sm font-semibold text-white">
                        {index + 1}
                      </div>
                      <p className="text-sm leading-6 text-slate-700">{item}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="Methodology" className="mt-5 space-y-5">
            <div className="grid gap-5 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-teal-700" />
                    Data stance
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-slate-700">
                  Synthetic source-style data is used because bank journey, control, and customer records are private. The
                  data model is documented so the artifact can be reviewed without claiming internal access.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-teal-700" />
                    PM workflow
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-slate-700">
                  The workbench connects requirements, user journeys, stakeholder needs, prioritization, experiment
                  planning, and post-launch metrics in one inspectable flow.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-700" />
                    Non-claims
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-slate-700">
                  This is not a production banking system, not a JPMorganChase internal analysis, and not evidence of real
                  customer outcomes. It is a PM artifact pattern for the role described.
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Evidence completeness</CardTitle>
                <CardDescription>Traceability and launch readiness checks from generated output files.</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={requirementCoverage} margin={{ left: 0, right: 18, top: 8, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#d9e2ea" />
                    <XAxis dataKey="category" angle={-14} textAnchor="end" interval={0} stroke="#475569" />
                    <YAxis stroke="#475569" />
                    <ChartTooltip />
                    <Area type="monotone" dataKey="traced" stackId="1" stroke="#0f766e" fill="#0f766e" isAnimationActive={false} />
                    <Area type="monotone" dataKey="open" stackId="1" stroke="#f59e0b" fill="#f59e0b" isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </main>
  );
}

export default App;
