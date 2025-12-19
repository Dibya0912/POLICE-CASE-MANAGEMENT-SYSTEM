"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Reply, HelpCircle, AlertCircle, Flag } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function AdminMessagesPage() {
  const { toast } = useToast()
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)
  const [replyText, setReplyText] = useState("")

  // Mock messages
  const messages = [
    {
      id: "1",
      from: "Officer John Smith",
      fromId: "1",
      type: "query" as const,
      subject: "Question about evaluation timeline",
      message: "When will my recent submission for CASE-2025-001 be evaluated? It has been 3 days.",
      timestamp: "2025-12-14T10:30:00",
      reply: null,
      district: "Central District",
    },
    {
      id: "2",
      from: "Officer Emily Brown",
      fromId: "4",
      type: "credit-theft" as const,
      subject: "Credit theft report for CASE-2025-002",
      message:
        "I submitted original evidence at 08:00. Officer X submitted nearly identical content at 08:30 with minimal changes.",
      timestamp: "2025-12-13T15:45:00",
      reply: null,
      district: "North District",
    },
  ]

  const selectedMsg = messages.find((m) => m.id === selectedMessage)

  const handleReply = () => {
    if (!replyText) {
      toast({
        title: "Validation Error",
        description: "Please write a reply message",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Reply Sent",
      description: "Your response has been sent to the officer",
    })

    setReplyText("")
    setSelectedMessage(null)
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
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Officer Messages</h1>
          <p className="text-muted-foreground mt-1">Review and respond to officer communications</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Message List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Inbox ({messages.length})
              </CardTitle>
              <CardDescription>Messages from officers across all districts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedMessage === msg.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedMessage(msg.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={getTypeColor(msg.type)}>
                            {getTypeIcon(msg.type)}
                            <span className="ml-1">{msg.type}</span>
                          </Badge>
                          {!msg.reply && (
                            <Badge variant="outline" className="text-xs">
                              Needs Reply
                            </Badge>
                          )}
                        </div>
                        <p className="font-semibold text-sm">{msg.subject}</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        From: <span className="font-medium">{msg.from}</span>
                      </p>
                      <p>District: {msg.district}</p>
                      <p>{new Date(msg.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Detail & Reply */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Reply className="h-5 w-5" />
                Message Details
              </CardTitle>
              <CardDescription>
                {selectedMsg ? `From ${selectedMsg.from}` : "Select a message to view and reply"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedMsg ? (
                <div className="space-y-6">
                  {/* Message Info */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge className={getTypeColor(selectedMsg.type)}>
                        {getTypeIcon(selectedMsg.type)}
                        <span className="ml-1">{selectedMsg.type}</span>
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Subject:</p>
                      <p className="font-semibold">{selectedMsg.subject}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">From:</p>
                      <p>
                        {selectedMsg.from} • {selectedMsg.district}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">Sent:</p>
                      <p className="text-sm">{new Date(selectedMsg.timestamp).toLocaleString()}</p>
                    </div>
                  </div>

                  <hr />

                  {/* Original Message */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Message:</p>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="text-sm">{selectedMsg.message}</p>
                    </div>
                  </div>

                  {selectedMsg.type === "credit-theft" && (
                    <Card className="bg-destructive/5 border-destructive/30">
                      <CardContent className="pt-4">
                        <p className="text-sm font-medium text-destructive mb-1">Credit Theft Report</p>
                        <p className="text-sm text-muted-foreground">
                          This requires investigation in the Credit Theft Inquiry panel. Respond to acknowledge receipt.
                        </p>
                      </CardContent>
                    </Card>
                  )}

                  <hr />

                  {/* Reply Form */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium">Your Reply:</p>
                    <Textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your response to the officer..."
                      rows={6}
                    />
                  </div>

                  <Button onClick={handleReply} className="w-full bg-primary hover:bg-primary/90" size="lg">
                    <Reply className="h-5 w-5 mr-2" />
                    Send Reply
                  </Button>
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a message from the inbox to view details and reply</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
