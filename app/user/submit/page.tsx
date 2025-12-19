"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { UserLayout } from "@/components/layouts/user-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockCases } from "@/lib/mock-data"
import { Upload, CheckCircle, ImageIcon, Video } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function SubmitEvidencePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [caseNumber, setCaseNumber] = useState("")
  const [leaderName, setLeaderName] = useState("")
  const [supporters, setSupporters] = useState("")
  const [description, setDescription] = useState("")
  const [photos, setPhotos] = useState<FileList | null>(null)
  const [videos, setVideos] = useState<FileList | null>(null)

  const userCases = mockCases.filter((c) => c.district === user?.district)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!caseNumber || !leaderName || !description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (!photos || photos.length === 0) {
      toast({
        title: "Validation Error",
        description: "At least one photo is required",
        variant: "destructive",
      })
      return
    }

    // Mock submission
    toast({
      title: "Evidence Submitted Successfully",
      description: `Case ${caseNumber} - You earned +1 point for valid submission`,
    })

    // Reset form
    setCaseNumber("")
    setLeaderName("")
    setSupporters("")
    setDescription("")
    setPhotos(null)
    setVideos(null)
  }

  return (
    <UserLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Submit Case Evidence</h1>
          <p className="text-muted-foreground mt-1">Upload evidence for cases assigned to your district</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Evidence Submission Form</CardTitle>
            <CardDescription>
              All fields marked with * are mandatory. Ensure evidence is authentic and relevant.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Case Selection */}
              <div className="space-y-2">
                <Label htmlFor="caseNumber">Case Number *</Label>
                <Select value={caseNumber} onValueChange={setCaseNumber}>
                  <SelectTrigger id="caseNumber">
                    <SelectValue placeholder="Select a case" />
                  </SelectTrigger>
                  <SelectContent>
                    {userCases.map((c) => (
                      <SelectItem key={c.id} value={c.caseNumber}>
                        {c.caseNumber} - {c.caseName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Leader Name */}
              <div className="space-y-2">
                <Label htmlFor="leaderName">Investigation Leader Name *</Label>
                <Input
                  id="leaderName"
                  value={leaderName}
                  onChange={(e) => setLeaderName(e.target.value)}
                  placeholder="Enter lead investigator name"
                  required
                />
              </div>

              {/* Supporters */}
              <div className="space-y-2">
                <Label htmlFor="supporters">Supporting Officers (Optional)</Label>
                <Input
                  id="supporters"
                  value={supporters}
                  onChange={(e) => setSupporters(e.target.value)}
                  placeholder="Enter names separated by commas"
                />
                <p className="text-xs text-muted-foreground">List any officers who assisted in evidence collection</p>
              </div>

              {/* Evidence Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Detailed Evidence Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide comprehensive details about the evidence collected, methods used, and relevance to the case..."
                  rows={6}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Quality and depth of description affects your evaluation score
                </p>
              </div>

              {/* Photo Upload */}
              <div className="space-y-2">
                <Label htmlFor="photos">Evidence Photos *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Input
                    id="photos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setPhotos(e.target.files)}
                    className="hidden"
                  />
                  <label htmlFor="photos" className="cursor-pointer">
                    <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Click to upload photos</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {photos ? `${photos.length} file(s) selected` : "JPG, PNG, HEIF (Max 10MB each)"}
                    </p>
                  </label>
                </div>
              </div>

              {/* Video Upload */}
              <div className="space-y-2">
                <Label htmlFor="videos">Evidence Videos (Optional)</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Input
                    id="videos"
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={(e) => setVideos(e.target.files)}
                    className="hidden"
                  />
                  <label htmlFor="videos" className="cursor-pointer">
                    <Video className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Click to upload videos</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {videos ? `${videos.length} file(s) selected` : "MP4, MOV (Max 50MB each)"}
                    </p>
                  </label>
                </div>
              </div>

              {/* Auto Fields Info */}
              <Card className="bg-muted/50">
                <CardContent className="pt-6">
                  <div className="space-y-2 text-sm">
                    <p className="font-medium">Auto-captured Information:</p>
                    <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                      <div>Officer ID: {user?.id || "AUTO"}</div>
                      <div>Timestamp: {new Date().toLocaleString()}</div>
                      <div>Police Station: {user?.district} Central</div>
                      <div>Submitter: {user?.name}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" size="lg">
                <Upload className="h-5 w-5 mr-2" />
                Submit Evidence for Evaluation
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Submission Guidelines */}
        <Card className="border-accent/50 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-accent">Submission Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>Faster, quality submissions receive priority evaluation and bonus points</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>Duplicate evidence from other officers will trigger credit theft inquiry</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>Valid submissions automatically earn +1 point before admin evaluation</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p>Admin evaluates depth, accuracy, and practical usefulness (max +25 points)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  )
}
