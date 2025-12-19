"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { mockSubmissions } from "@/lib/mock-data"
import { Scale, AlertTriangle, CheckCircle, XCircle, Flag } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function InquiryPage() {
  const { toast } = useToast()
  const [selectedCase, setSelectedCase] = useState<string | null>(null)
  const [verdicts, setVerdicts] = useState<{ [key: string]: "genuine" | "attempted" | "malicious" | null }>({})
  const [notes, setNotes] = useState("")

  // Mock flagged submissions
  const flaggedSubmissions = [
    {
      caseNumber: "CASE-2025-001",
      submissions: [
        { ...mockSubmissions[0], id: "sub1", flagReason: "Duplicate photos detected" },
        {
          id: "sub2",
          caseId: "1",
          caseNumber: "CASE-2025-001",
          officerId: "2",
          officerName: "Officer Sarah Johnson",
          leaderName: "Officer Sarah Johnson",
          supporters: [],
          description: "Similar evidence with slightly different wording",
          photos: ["/cctv-footage.jpg"],
          videos: [],
          timestamp: "2025-12-11T08:45:00",
          policeStation: "Central District Central Station",
          district: "Central District",
          systemScore: 1,
          status: "flagged" as const,
          flagReason: "Similar content to another submission",
        },
      ],
    },
  ]

  const handleVerdict = (submissionId: string, verdict: "genuine" | "attempted" | "malicious") => {
    setVerdicts({ ...verdicts, [submissionId]: verdict })
  }

  const handleSubmitInquiry = () => {
    const genuineCount = Object.values(verdicts).filter((v) => v === "genuine").length
    const penaltyCount = Object.values(verdicts).filter((v) => v !== "genuine" && v !== null).length

    toast({
      title: "Inquiry Completed",
      description: `${genuineCount} genuine, ${penaltyCount} penalized`,
    })

    setSelectedCase(null)
    setVerdicts({})
    setNotes("")
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Credit Theft Inquiry</h1>
          <p className="text-muted-foreground mt-1">
            Investigate and resolve evidence duplication and credit theft cases
          </p>
        </div>

        {/* Inquiry Triggers Info */}
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Inquiry Trigger Conditions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>An inquiry is automatically triggered when:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Duplicate photos or videos are detected across submissions</li>
              <li>Similar text descriptions are found (possible plagiarism)</li>
              <li>Officer files a credit theft complaint</li>
              <li>Admin manually flags suspicious behavior</li>
            </ul>
          </CardContent>
        </Card>

        {/* Flagged Cases */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="h-5 w-5 text-destructive" />
                Flagged Cases
              </CardTitle>
              <CardDescription>Cases requiring investigation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {flaggedSubmissions.map((flaggedCase) => (
                  <div
                    key={flaggedCase.caseNumber}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedCase === flaggedCase.caseNumber
                        ? "border-destructive bg-destructive/10"
                        : "border-border hover:border-destructive/50"
                    }`}
                    onClick={() => setSelectedCase(flaggedCase.caseNumber)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold font-mono">{flaggedCase.caseNumber}</p>
                      <Badge className="bg-destructive text-destructive-foreground">
                        {flaggedCase.submissions.length} Submissions
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Multiple officers submitted similar evidence</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inquiry Panel */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5" />
                Investigation Panel
              </CardTitle>
              <CardDescription>
                {selectedCase ? `Investigating ${selectedCase}` : "Select a flagged case to investigate"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedCase ? (
                <div className="space-y-6">
                  {flaggedSubmissions
                    .find((f) => f.caseNumber === selectedCase)
                    ?.submissions.map((sub) => (
                      <Card key={sub.id} className="border-destructive/30">
                        <CardContent className="pt-6 space-y-4">
                          <div>
                            <p className="font-semibold">{sub.officerName}</p>
                            <p className="text-xs text-muted-foreground">
                              Submitted: {new Date(sub.timestamp).toLocaleString()}
                            </p>
                            <Badge className="mt-2 bg-destructive/20 text-destructive">{sub.flagReason}</Badge>
                          </div>

                          <div className="bg-muted p-3 rounded text-sm">
                            <p className="text-xs text-muted-foreground mb-1">Evidence Description:</p>
                            <p className="line-clamp-2">{sub.description}</p>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium">Verdict:</p>
                            <div className="grid grid-cols-3 gap-2">
                              <Button
                                size="sm"
                                variant={verdicts[sub.id] === "genuine" ? "default" : "outline"}
                                onClick={() => handleVerdict(sub.id, "genuine")}
                                className={verdicts[sub.id] === "genuine" ? "bg-success" : ""}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Genuine
                              </Button>
                              <Button
                                size="sm"
                                variant={verdicts[sub.id] === "attempted" ? "default" : "outline"}
                                onClick={() => handleVerdict(sub.id, "attempted")}
                                className={verdicts[sub.id] === "attempted" ? "bg-accent" : ""}
                              >
                                <AlertTriangle className="h-4 w-4 mr-1" />
                                Attempted
                              </Button>
                              <Button
                                size="sm"
                                variant={verdicts[sub.id] === "malicious" ? "default" : "outline"}
                                onClick={() => handleVerdict(sub.id, "malicious")}
                                className={verdicts[sub.id] === "malicious" ? "bg-destructive" : ""}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Malicious
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Investigation Notes</label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add any notes about your investigation and decision..."
                      rows={4}
                    />
                  </div>

                  {/* Penalty Info */}
                  <Card className="bg-muted/50">
                    <CardContent className="pt-4 text-sm space-y-2">
                      <p className="font-medium">Penalty Actions:</p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>
                          <strong>Attempted Credit Theft:</strong> Points deducted, rank drop
                        </li>
                        <li>
                          <strong>Malicious:</strong> Severe penalty, promotion impact, flag on profile
                        </li>
                        <li>
                          <strong>Repeat Offenses:</strong> Marked as "Unreliable Officer"
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Button
                    onClick={handleSubmitInquiry}
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                    disabled={Object.values(verdicts).some((v) => v === null)}
                  >
                    <Scale className="h-5 w-5 mr-2" />
                    Submit Inquiry Results
                  </Button>
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <Scale className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a flagged case from the list to begin investigation</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
