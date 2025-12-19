"use client"

import { useAuth } from "@/lib/auth-context"
import { UserLayout } from "@/components/layouts/user-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockOfficers } from "@/lib/mock-data"
import { Trophy, Medal, Award, AlertTriangle, TrendingUp } from "lucide-react"

export default function RankingsPage() {
  const { user } = useAuth()

  // Find current user
  const currentOfficer = mockOfficers.find((o) => o.district === user?.district) || mockOfficers[0]

  // Get station rankings (same district)
  const stationRankings = mockOfficers.filter((o) => o.district === user?.district).sort((a, b) => b.points - a.points)

  // Get district rankings (all)
  const districtRankings = mockOfficers.sort((a, b) => b.points - a.points).slice(0, 10)

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-accent" />
    if (rank === 2) return <Medal className="h-5 w-5 text-muted-foreground" />
    if (rank === 3) return <Award className="h-5 w-5 text-amber-700" />
    return <span className="text-sm font-bold w-5 text-center">{rank}</span>
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Rankings & Performance</h1>
          <p className="text-muted-foreground mt-1">Your competitive standing and achievement history</p>
        </div>

        {/* Personal Performance Card */}
        <Card className="border-2 border-accent/50 bg-gradient-to-br from-accent/5 to-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Your Performance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Points</p>
                <p className="text-3xl font-bold text-accent">{currentOfficer.points}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Station Rank</p>
                <p className="text-3xl font-bold text-primary">#{currentOfficer.rank}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">District Rank</p>
                <p className="text-3xl font-bold text-secondary">#{currentOfficer.districtRank}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Penalties</p>
                <p
                  className={`text-3xl font-bold ${currentOfficer.penaltyCount > 0 ? "text-destructive" : "text-success"}`}
                >
                  {currentOfficer.penaltyCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Police Station Rankings */}
        <Card>
          <CardHeader>
            <CardTitle>Police Station Rankings</CardTitle>
            <CardDescription>
              Officers in {user?.district} - {currentOfficer.policeStation}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stationRankings.map((officer, index) => {
                const isCurrentUser = officer.email === user?.email
                return (
                  <div
                    key={officer.id}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                      isCurrentUser ? "border-accent bg-accent/10 shadow-md" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10">{getRankIcon(index + 1)}</div>
                      <div>
                        <p className="font-semibold">
                          {officer.name}
                          {isCurrentUser && <Badge className="ml-2 bg-accent text-accent-foreground">You</Badge>}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {officer.solvedCases} cases solved • {officer.activeCases} active
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-accent">{officer.points}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* District Rankings */}
        <Card>
          <CardHeader>
            <CardTitle>District-Wide Rankings</CardTitle>
            <CardDescription>Top 10 performers across all districts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {districtRankings.map((officer, index) => {
                const isCurrentUser = officer.email === user?.email
                return (
                  <div
                    key={officer.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      isCurrentUser ? "border-2 border-accent bg-accent/10" : "border-border"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10">{getRankIcon(index + 1)}</div>
                      <div>
                        <p className="font-semibold">
                          {officer.name}
                          {isCurrentUser && <Badge className="ml-2 bg-accent text-accent-foreground">You</Badge>}
                        </p>
                        <p className="text-sm text-muted-foreground">{officer.district}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{officer.points}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Penalty History */}
        {currentOfficer.penaltyCount > 0 && (
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Penalty History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm font-medium">
                  Total Penalties: <span className="text-destructive font-bold">{currentOfficer.penaltyCount}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Penalties are issued for credit theft attempts or malicious submissions. Contact admin for dispute
                  resolution. Repeated violations impact promotion eligibility.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </UserLayout>
  )
}
