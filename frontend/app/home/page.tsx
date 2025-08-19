"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { UserPlus, MessageCircle, MapPin, Clock, Users, Edit3, Save, X } from "lucide-react"

// Mock user data - in a real app, this would come from authentication
const currentUser = {
  id: "1",
  name: "Alex Johnson",
  community: "student",
  avatar: "/placeholder.svg?height=40&width=40",
  location: "New York, NY",
  university: "Columbia University",
  major: "Computer Science",
  year: "Senior",
  joinDate: "2024",
  connections: 45,
  pendingRequests: 3,
  bio: "Passionate computer science student interested in AI and machine learning. Always looking to connect with fellow students and collaborate on exciting projects!",
}

// Mock data for community members
const communityMembers = [
  {
    id: "2",
    name: "Sarah Chen",
    community: "student",
    avatar: "/placeholder.svg?height=60&width=60",
    location: "Boston, MA",
    university: "MIT",
    major: "Computer Science",
    year: "Junior",
    mutualConnections: 5,
    status: "none",
    lastActive: "2 hours ago",
  },
  {
    id: "3",
    name: "Marcus Williams",
    community: "student",
    avatar: "/placeholder.svg?height=60&width=60",
    location: "Stanford, CA",
    university: "Stanford University",
    major: "Business Administration",
    year: "Senior",
    mutualConnections: 3,
    status: "none",
    lastActive: "1 day ago",
  },
  {
    id: "4",
    name: "Emily Rodriguez",
    community: "student",
    avatar: "/placeholder.svg?height=60&width=60",
    location: "Austin, TX",
    university: "UT Austin",
    major: "Psychology",
    year: "Sophomore",
    mutualConnections: 8,
    status: "none",
    lastActive: "30 minutes ago",
  },
  {
    id: "5",
    name: "David Kim",
    community: "student",
    avatar: "/placeholder.svg?height=60&width=60",
    location: "Seattle, WA",
    university: "University of Washington",
    major: "Engineering",
    year: "Graduate",
    mutualConnections: 2,
    status: "none",
    lastActive: "5 hours ago",
  },
  {
    id: "6",
    name: "Jessica Park",
    community: "student",
    avatar: "/placeholder.svg?height=60&width=60",
    location: "Los Angeles, CA",
    university: "UCLA",
    major: "Art History",
    year: "Junior",
    mutualConnections: 4,
    status: "none",
    lastActive: "1 hour ago",
  },
]

export default function HomePage() {
  const [members, setMembers] = useState(communityMembers)
  const [isEditingBio, setIsEditingBio] = useState(false)
  const [bioText, setBioText] = useState(currentUser.bio)
  const [tempBioText, setTempBioText] = useState(currentUser.bio)

  const handleSendRequest = (memberId: string) => {
    setMembers(members.map((member) => (member.id === memberId ? { ...member, status: "pending" } : member)))
  }

  const handleSaveBio = () => {
    setBioText(tempBioText)
    setIsEditingBio(false)
  }

  const handleCancelBio = () => {
    setTempBioText(bioText)
    setIsEditingBio(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={currentUser} />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar - User Profile Card */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="sticky top-24">
              <CardHeader className="text-center pb-4">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
                  <AvatarFallback className="text-xl">
                    {currentUser.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="font-serif text-xl">{currentUser.name}</CardTitle>
                <CardDescription className="space-y-1">
                  <div className="flex items-center justify-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{currentUser.location}</span>
                  </div>
                  <div className="font-medium">{currentUser.university}</div>
                  <div className="text-sm">
                    {currentUser.major} • {currentUser.year}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bio Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm">About Me</h4>
                    {!isEditingBio && (
                      <Button variant="ghost" size="sm" onClick={() => setIsEditingBio(true)} className="h-6 w-6 p-0">
                        <Edit3 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  {isEditingBio ? (
                    <div className="space-y-2">
                      <Textarea
                        value={tempBioText}
                        onChange={(e) => setTempBioText(e.target.value)}
                        placeholder="Write something about yourself..."
                        className="min-h-[80px] text-sm"
                      />
                      <div className="flex space-x-2">
                        <Button size="sm" onClick={handleSaveBio} className="flex-1">
                          <Save className="w-3 h-3 mr-1" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelBio} className="flex-1 bg-transparent">
                          <X className="w-3 h-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground leading-relaxed">{bioText}</p>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="font-semibold text-lg">{currentUser.connections}</div>
                    <div className="text-xs text-muted-foreground">Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-lg">{currentUser.pendingRequests}</div>
                    <div className="text-xs text-muted-foreground">Requests</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Section - Blank for now */}
          <div className="lg:col-span-6">
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <MessageCircle className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold">Coming Soon</h3>
                  <p className="text-muted-foreground">
                    This space will feature your personalized feed and updates from your community.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Community Members */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-serif text-lg flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Discover Students
                </CardTitle>
                <CardDescription>Connect with fellow students in your community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[600px] overflow-y-auto">
                {members.map((member) => (
                  <div key={member.id} className="space-y-3 pb-4 border-b border-border last:border-b-0 last:pb-0">
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="text-sm">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{member.name}</h4>
                        <p className="text-xs text-muted-foreground truncate">{member.university}</p>
                        <p className="text-xs text-muted-foreground">
                          {member.major} • {member.year}
                        </p>
                        <div className="flex items-center space-x-1 mt-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-xs text-muted-foreground">{member.lastActive}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground">{member.mutualConnections} mutual connections</div>
                      {member.status === "none" && (
                        <Button size="sm" onClick={() => handleSendRequest(member.id)} className="w-full h-8 text-xs">
                          <UserPlus className="w-3 h-3 mr-1" />
                          Connect
                        </Button>
                      )}
                      {member.status === "pending" && (
                        <Button size="sm" variant="outline" disabled className="w-full h-8 text-xs bg-transparent">
                          <Clock className="w-3 h-3 mr-1" />
                          Request Sent
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
