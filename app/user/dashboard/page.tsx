"use client"

import { useAuth } from "@/lib/auth-context"
import { UserLayout } from "@/components/layouts/user-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Briefcase, CheckCircle, Trophy, TrendingUp, Award, AlertCircle, Bell } from "lucide-react"
import { mockOfficers, mockCases } from "@/lib/mock-data"

export default function UserDashboard() {
  const { user } = useAuth()

  const currentOfficer = mockOfficers.find((o) => o.district === user?.district) || mockOfficers[0]

  const districtOfficers = mockOfficers.filter((o) => o.district === user?.district)

  const chartData = districtOfficers.map((officer) => ({
    name: officer.name.split(" ")[1],
    points: officer.points,
    isCurrentUser: officer.email === user?.email,
  }))

  const newCases = mockCases.filter(
    (c) => c.district === user?.district && new Date(c.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  )

  return (
    <UserLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user?.name} • {currentOfficer.policeStation}
          </p>
        </div>

        {newCases.length > 0 && (
          <Card className="border-accent bg-accent/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Bell className="h-5 w-5" />
                New Case Assigned
                <Badge className="bg-accent text-accent-foreground ml-2">{newCases.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {newCases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-background border border-accent/30"
                  >
                    <div>
                      <p className="font-semibold text-sm">{caseItem.caseName}</p>
                      <p className="text-xs text-muted-foreground">{caseItem.caseNumber}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      New
                    </Badge>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground mt-3">
                  Check the Cases section to view full details and submit evidence
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Cases</CardTitle>
              <Briefcase className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{currentOfficer.activeCases}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently investigating</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-success">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Solved Cases</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">{currentOfficer.solvedCases}</div>
              <p className="text-xs text-muted-foreground mt-1">Successfully closed</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Points</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{currentOfficer.points}</div>
              <p className="text-xs text-muted-foreground mt-1">Performance score</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-secondary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">District Rank</CardTitle>
              <Trophy className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">#{currentOfficer.districtRank}</div>
              <p className="text-xs text-muted-foreground mt-1">In {user?.district}</p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-accent" />
              District Performance Rankings
            </CardTitle>
            <CardDescription>Point comparison with fellow officers in {user?.district}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="points" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.isCurrentUser ? "hsl(var(--accent))" : "hsl(var(--primary))"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              <span className="inline-block w-3 h-3 rounded bg-accent mr-2" />
              Your performance is highlighted in gold
            </p>
          </CardContent>
        </Card>

        {currentOfficer.penaltyCount > 0 && (
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                Penalty Notice & History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">
                You have <span className="font-bold">{currentOfficer.penaltyCount}</span> penalty flag(s) on your
                record. This may impact your promotion eligibility. Contact admin for clarification.
              </p>
              {currentOfficer.penalties && currentOfficer.penalties.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold">Penalty Details:</p>
                  {currentOfficer.penalties.map((penalty) => (
                    <div key={penalty.id} className="bg-background p-3 rounded-lg border border-destructive/30">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{penalty.reason}</p>
                          <p className="text-xs text-muted-foreground">
                            Case: {penalty.caseNumber} • {new Date(penalty.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="destructive" className="text-xs">
                          -{penalty.pointsDeducted} pts
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground italic mt-3">
                    Warning: Misconduct impacts promotion eligibility and career advancement opportunities.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </UserLayout>
  )
}
