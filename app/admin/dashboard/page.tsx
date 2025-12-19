"use client"

import { AdminLayout } from "@/components/layouts/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, AlertTriangle, FileText, TrendingUp, Clock } from "lucide-react"
import { mockCases, mockOfficers, mockSubmissions } from "@/lib/mock-data"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

export default function AdminDashboard() {
  const totalCases = mockCases.length
  const activeCases = mockCases.filter((c) => c.status === "active").length
  const underReviewOfficers = mockOfficers.filter((o) => o.penaltyCount > 0).length
  const pendingSubmissions = mockSubmissions.filter((s) => s.status === "pending").length

  const casesByStatus = [
    { name: "Active", value: mockCases.filter((c) => c.status === "active").length, fill: "hsl(var(--primary))" },
    { name: "Solved", value: mockCases.filter((c) => c.status === "solved").length, fill: "hsl(var(--success))" },
    {
      name: "Under Review",
      value: mockCases.filter((c) => c.status === "under-review").length,
      fill: "hsl(var(--accent))",
    },
  ]

  const topOfficers = mockOfficers.slice(0, 5)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">System overview and key metrics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Cases</CardTitle>
              <Briefcase className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{totalCases}</div>
              <p className="text-xs text-muted-foreground mt-1">{activeCases} currently active</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Investigations</CardTitle>
              <Clock className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{activeCases}</div>
              <p className="text-xs text-muted-foreground mt-1">Ongoing cases</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-destructive">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Officers Under Review</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{underReviewOfficers}</div>
              <p className="text-xs text-muted-foreground mt-1">With penalty flags</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-secondary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Evaluations</CardTitle>
              <FileText className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">{pendingSubmissions}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting review</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Cases by Status */}
          <Card>
            <CardHeader>
              <CardTitle>Cases by Status</CardTitle>
              <CardDescription>Distribution of case statuses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={casesByStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {casesByStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Top Performing Officers
              </CardTitle>
              <CardDescription>Highest point scorers system-wide</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topOfficers.map((officer, index) => (
                  <div key={officer.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="font-bold text-lg text-accent w-6">#{index + 1}</div>
                      <div>
                        <p className="font-semibold text-sm">{officer.name}</p>
                        <p className="text-xs text-muted-foreground">{officer.district}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-accent">{officer.points}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>System Activity</CardTitle>
            <CardDescription>Recent submissions and evaluations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="font-medium">{submission.officerName}</p>
                    <p className="text-sm text-muted-foreground">
                      {submission.caseNumber} • {new Date(submission.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{submission.status === "evaluated" ? "Evaluated" : "Pending"}</p>
                    {submission.status === "evaluated" && (
                      <p className="text-xs text-muted-foreground">
                        Total:{" "}
                        {(submission.depthScore || 0) +
                          (submission.accuracyScore || 0) +
                          (submission.practicalScore || 0)}{" "}
                        pts
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
