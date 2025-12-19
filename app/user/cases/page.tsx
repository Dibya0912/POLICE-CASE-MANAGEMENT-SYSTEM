"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { UserLayout } from "@/components/layouts/user-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockCases } from "@/lib/mock-data"
import { Calendar, MapPin, AlertCircle, CheckCircle, Clock, ShieldAlert } from "lucide-react"

export default function CasesPage() {
  const { user } = useAuth()
  const [selectedCase, setSelectedCase] = useState<string | null>(null)

  const samDistrictCases = mockCases.filter((c) => c.district === user?.district)
  const otherDistrictCases = mockCases.filter((c) => c.district !== user?.district)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-primary text-primary-foreground"
      case "solved":
        return "bg-success text-success-foreground"
      case "under-review":
        return "bg-accent text-accent-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Clock className="h-4 w-4" />
      case "solved":
        return <CheckCircle className="h-4 w-4" />
      case "under-review":
        return <AlertCircle className="h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Active Cases</h1>
          <p className="text-muted-foreground mt-1">View and manage case assignments</p>
        </div>

        {/* Same District Cases */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-foreground">
            Your District Cases ({samDistrictCases.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {samDistrictCases.map((caseItem) => (
              <Card key={caseItem.id} className="hover:shadow-lg transition-shadow border-2">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{caseItem.caseName}</CardTitle>
                      <CardDescription className="font-mono text-xs">{caseItem.caseNumber}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(caseItem.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(caseItem.status)}
                        {caseItem.status}
                      </span>
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{caseItem.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{caseItem.district}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Deadline: {new Date(caseItem.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {caseItem.referenceImages && caseItem.referenceImages.length > 0 && (
                    <div>
                      <p className="text-xs font-medium mb-2 text-muted-foreground">Reference Images:</p>
                      <div className="flex gap-2">
                        {caseItem.referenceImages.slice(0, 3).map((img, idx) => (
                          <img
                            key={idx}
                            src={img || "/placeholder.svg"}
                            alt={`Reference ${idx + 1}`}
                            className="h-16 w-16 object-cover rounded border"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <Button className="w-full bg-primary hover:bg-primary/90">View Full Details & Submit Evidence</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {otherDistrictCases.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-foreground">
              Other District Cases (View Only) - {otherDistrictCases.length}
            </h2>
            <Card className="bg-muted/30 border-dashed mb-4">
              <CardContent className="py-4">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">District Access Control</p>
                    <p className="text-sm text-muted-foreground">
                      These cases belong to other districts. You can view details but cannot submit evidence. Only
                      officers from the assigned district can upload reports.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="grid gap-4 md:grid-cols-2">
              {otherDistrictCases.map((caseItem) => (
                <Card key={caseItem.id} className="opacity-70 border-dashed">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{caseItem.caseName}</CardTitle>
                        <CardDescription className="font-mono text-xs">{caseItem.caseNumber}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(caseItem.status)}>{caseItem.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{caseItem.description}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{caseItem.district}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Deadline: {new Date(caseItem.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="bg-muted p-3 rounded-lg border border-dashed">
                      <p className="text-xs font-medium text-muted-foreground text-center">
                        This case belongs to another district
                      </p>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline" disabled>
                      <ShieldAlert className="h-4 w-4 mr-2" />
                      Submit Disabled (Different District)
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {samDistrictCases.length === 0 && otherDistrictCases.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No active cases at this time</p>
            </CardContent>
          </Card>
        )}
      </div>
    </UserLayout>
  )
}
