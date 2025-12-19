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
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, AlertCircle, HelpCircle, Flag } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function MessagesPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [messageType, setMessageType] = useState<"query" | "complaint" | "credit-theft">("query")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  // Mock message history
  const [messageHistory] = useState([
    {
      id: "1",
      type: "query",
      subject: "Question about evaluation timeline",
      message: "When will my recent submission be evaluated?",
      timestamp: "2025-12-14T10:30:00",
      reply: "Your submission is in queue. Expected evaluation within 48 hours.",
      replyTimestamp: "2025-12-14T14:20:00",
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!subject || !message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Message Sent Successfully",
      description: "Admin will review and respond soon",
    })

    // Reset form
    setSubject("")
    setMessage("")
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "query":
        return <HelpCircle className="h-4 w-4" />
      case "complaint":
        return <AlertCircle className="h-4 w-4" />
      case "credit-theft":
        return <Flag className="h-4 w-4" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "query":
        return "bg-primary text-primary-foreground"
      case "complaint":
        return "bg-accent text-accent-foreground"
      case "credit-theft":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Message Admin</h1>
          <p className="text-muted-foreground mt-1">Send queries, complaints, or report credit theft</p>
        </div>

        {/* Send New Message */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              Send New Message
            </CardTitle>
            <CardDescription>
              Messages are reviewed by police authorities and responded to within 48 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="messageType">Message Type</Label>
                <Select
                  value={messageType}
                  onValueChange={(value: "query" | "complaint" | "credit-theft") => setMessageType(value)}
                >
                  <SelectTrigger id="messageType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="query">
                      <div className="flex items-center gap-2">
                        <HelpCircle className="h-4 w-4" />
                        General Query
                      </div>
                    </SelectItem>
                    <SelectItem value="complaint">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        Complaint
                      </div>
                    </SelectItem>
                    <SelectItem value="credit-theft">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4" />
                        Credit Theft Report
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of your message"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Provide detailed information..."
                  rows={6}
                  required
                />
              </div>

              {messageType === "credit-theft" && (
                <Card className="bg-destructive/10 border-destructive/30">
                  <CardContent className="pt-4">
                    <p className="text-sm text-destructive font-medium">Credit Theft Reporting</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Include case number, timestamp, and specific officers involved. False reports may result in
                      penalties.
                    </p>
                  </CardContent>
                </Card>
              )}

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4 mr-2" />
                Send Message to Admin
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Message History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Message History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messageHistory.map((msg) => (
                <div key={msg.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge className={getTypeColor(msg.type)}>
                          {getTypeIcon(msg.type)}
                          <span className="ml-1">{msg.type}</span>
                        </Badge>
                        <p className="font-semibold">{msg.subject}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{new Date(msg.timestamp).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="pl-4 border-l-2 border-primary/30">
                    <p className="text-sm">{msg.message}</p>
                  </div>

                  {msg.reply && (
                    <div className="bg-accent/10 rounded-lg p-3 border border-accent/30">
                      <p className="text-xs font-medium text-accent mb-1">
                        Admin Reply • {new Date(msg.replyTimestamp!).toLocaleString()}
                      </p>
                      <p className="text-sm">{msg.reply}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  )
}
