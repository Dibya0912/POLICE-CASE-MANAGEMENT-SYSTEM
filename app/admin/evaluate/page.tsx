"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { mockSubmissions } from "@/lib/mock-data"
import { FileCheck, Clock, CheckCircle, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function EvaluatePage() {
  const { toast } = useToast()
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null)
  const [depthScore, setDepthScore] = useState([5])
  const [accuracyScore, setAccuracyScore] = useState([5])
  const [practicalScore, setPracticalScore] = useState([5])

  const submission = mockSubmissions.find((s) => s.id === selectedSubmission)

  const handleEvaluate = () => {
    if (!selectedSubmission) return

    toast({
      title: "Evaluation Submitted",
      description: `Total score: ${depthScore[0] + accuracyScore[0] + practicalScore[0]} points awarded`,
    })

    setSelectedSubmission(null)
    setDepthScore([5])
    setAccuracyScore([5])
    setPracticalScore([5])
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Evaluate Submissions</h1>
          <p className="text-muted-foreground mt-1">Two-stage evaluation: System auto-validation + Admin scoring</p>
        </div>

        {/* Evaluation Process Info */}
        <Card className="border-accent/50 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-accent">Evaluation Process</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>
                <strong>Stage 1 (Auto):</strong> System validates submission format and awards +1 point
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Star className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>
                <strong>Stage 2 (Admin):</strong> You evaluate depth, accuracy, and usefulness (max +25 points)
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>
                <strong>Priority:</strong> Earlier submissions are evaluated first for fairness
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Pending Submissions */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Evaluations</CardTitle>
              <CardDescription>Submissions awaiting admin review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSubmissions.map((sub) => (
                  <div
                    key={sub.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedSubmission === sub.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedSubmission(sub.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{sub.officerName}</p>
                        <p className="text-sm text-muted-foreground">{sub.policeStation}</p>
                      </div>
                      <Badge className={sub.status === "evaluated" ? "bg-success" : "bg-accent"}>
                        {sub.status === "evaluated" ? "Evaluated" : "Pending"}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p>
                        <strong>Case:</strong> {sub.caseNumber}
                      </p>
                      <p>
                        <strong>Submitted:</strong> {new Date(sub.timestamp).toLocaleString()}
                      </p>
                      <p>
                        <strong>System Score:</strong> +{sub.systemScore} (auto)
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Form */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Admin Evaluation
              </CardTitle>
              <CardDescription>
                {submission ? `Evaluating ${submission.officerName}'s submission` : "Select a submission to evaluate"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submission ? (
                <div className="space-y-6">
                  {/* Evidence Details */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Evidence Description</Label>
                      <p className="text-sm mt-1 p-3 bg-muted rounded-lg">{submission.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <Label className="text-xs text-muted-foreground">Photos Uploaded</Label>
                        <p className="font-semibold">{submission.photos.length} files</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Videos Uploaded</Label>
                        <p className="font-semibold">{submission.videos.length} files</p>
                      </div>
                    </div>
                  </div>

                  <hr />

                  {/* Scoring */}
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label>Depth Score</Label>
                        <span className="text-sm font-bold text-accent">{depthScore[0]} / 10</span>
                      </div>
                      <Slider value={depthScore} onValueChange={setDepthScore} max={10} step={1} className="w-full" />
                      <p className="text-xs text-muted-foreground">How thorough and detailed is the evidence?</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label>Accuracy Score</Label>
                        <span className="text-sm font-bold text-accent">{accuracyScore[0]} / 10</span>
                      </div>
                      <Slider
                        value={accuracyScore}
                        onValueChange={setAccuracyScore}
                        max={10}
                        step={1}
                        className="w-full"
                      />
                      <p className="text-xs text-muted-foreground">How accurate and reliable is the evidence?</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label>Practical Usefulness Score</Label>
                        <span className="text-sm font-bold text-accent">{practicalScore[0]} / 10</span>
                      </div>
                      <Slider
                        value={practicalScore}
                        onValueChange={setPracticalScore}
                        max={10}
                        step={1}
                        className="w-full"
                      />
                      <p className="text-xs text-muted-foreground">How useful is this for solving the case?</p>
                    </div>
                  </div>

                  {/* Total Score */}
                  <Card className="bg-accent/10 border-accent/30">
                    <CardContent className="pt-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">Total Points to Award</p>
                        <p className="text-4xl font-bold text-accent">
                          {submission.systemScore + depthScore[0] + accuracyScore[0] + practicalScore[0]}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          System: +{submission.systemScore} | Admin: +
                          {depthScore[0] + accuracyScore[0] + practicalScore[0]}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Button onClick={handleEvaluate} className="w-full bg-primary hover:bg-primary/90" size="lg">
                    <FileCheck className="h-5 w-5 mr-2" />
                    Submit Evaluation
                  </Button>
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <FileCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a submission from the list to begin evaluation</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
