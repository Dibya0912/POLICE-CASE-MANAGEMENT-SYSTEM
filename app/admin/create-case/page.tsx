"use client"

import type React from "react"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { districts } from "@/lib/mock-data"
import { PlusCircle, ImageIcon, Video, FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function CreateCasePage() {
  const { toast } = useToast()
  const [caseName, setCaseName] = useState("")
  const [description, setDescription] = useState("")
  const [district, setDistrict] = useState("")
  const [deadline, setDeadline] = useState("")
  const [referenceImages, setReferenceImages] = useState<FileList | null>(null)
  const [referenceVideos, setReferenceVideos] = useState<FileList | null>(null)

  const caseNumber = `CASE-2025-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!caseName || !description || !district || !deadline) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Case Created Successfully",
      description: `${caseNumber} has been created and assigned to ${district}`,
    })

    // Reset form
    setCaseName("")
    setDescription("")
    setDistrict("")
    setDeadline("")
    setReferenceImages(null)
    setReferenceVideos(null)
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Create New Case</h1>
          <p className="text-muted-foreground mt-1">Add a new investigation case to the system</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlusCircle className="h-5 w-5" />
              Case Details
            </CardTitle>
            <CardDescription>All information will be distributed to assigned police stations</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Auto-generated Case Number */}
              <div className="space-y-2">
                <Label>Case Number (Auto-generated)</Label>
                <Input value={caseNumber} disabled className="font-mono font-bold" />
              </div>

              {/* Case Name */}
              <div className="space-y-2">
                <Label htmlFor="caseName">Case Name *</Label>
                <Input
                  id="caseName"
                  value={caseName}
                  onChange={(e) => setCaseName(e.target.value)}
                  placeholder="E.g., Downtown Robbery Investigation"
                  required
                />
              </div>

              {/* Detailed Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Detailed Case Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide comprehensive details about the case, background information, and investigation requirements..."
                  rows={8}
                  required
                />
              </div>

              {/* District Selection */}
              <div className="space-y-2">
                <Label htmlFor="district">Assign to District *</Label>
                <Select value={district} onValueChange={setDistrict}>
                  <SelectTrigger id="district">
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Deadline */}
              <div className="space-y-2">
                <Label htmlFor="deadline">Investigation Deadline *</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                />
              </div>

              {/* Reference Images */}
              <div className="space-y-2">
                <Label htmlFor="refImages">Reference Images</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Input
                    id="refImages"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setReferenceImages(e.target.files)}
                    className="hidden"
                  />
                  <label htmlFor="refImages" className="cursor-pointer">
                    <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Upload reference images</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {referenceImages
                        ? `${referenceImages.length} file(s) selected`
                        : "Crime scene, evidence photos, etc."}
                    </p>
                  </label>
                </div>
              </div>

              {/* Reference Videos */}
              <div className="space-y-2">
                <Label htmlFor="refVideos">Reference Videos</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Input
                    id="refVideos"
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={(e) => setReferenceVideos(e.target.files)}
                    className="hidden"
                  />
                  <label htmlFor="refVideos" className="cursor-pointer">
                    <Video className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Upload reference videos</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {referenceVideos
                        ? `${referenceVideos.length} file(s) selected`
                        : "Surveillance footage, witness videos, etc."}
                    </p>
                  </label>
                </div>
              </div>

              {/* Case Report PDF Info */}
              <Card className="bg-accent/10 border-accent/30">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-accent">Official Case Report PDF</p>
                      <p className="text-sm text-muted-foreground">
                        After creation, an official PDF will be generated and distributed to all officers in the
                        assigned district. Officers cannot modify this admin report.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" size="lg">
                <PlusCircle className="h-5 w-5 mr-2" />
                Create Case & Distribute Report
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
