"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const jobs = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    department: "Engineering",
    level: "Senior",
    location: "Remote",
    type: "Full-time",
    description:
      "Lead frontend development across our product suite. Work with React, TypeScript, and modern web technologies.",
  },
  {
    id: 2,
    title: "Product Designer",
    department: "Design",
    level: "Mid-level",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Create beautiful and intuitive user experiences. Collaborate with engineers and product teams.",
  },
  {
    id: 3,
    title: "Full Stack Engineer",
    department: "Engineering",
    level: "Junior",
    location: "Remote",
    type: "Full-time",
    description: "Build scalable backend systems and engaging frontends. Grow your skills in a supportive environment.",
  },
  {
    id: 4,
    title: "Product Manager",
    department: "Product",
    level: "Senior",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Define product strategy and roadmap. Lead cross-functional teams toward ambitious goals.",
  },
  {
    id: 5,
    title: "Content Marketing Manager",
    department: "Marketing",
    level: "Mid-level",
    location: "New York, NY",
    type: "Full-time",
    description: "Create compelling content that resonates with our audience and drives engagement.",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    department: "Infrastructure",
    level: "Mid-level",
    location: "Remote",
    type: "Full-time",
    description: "Build and maintain infrastructure that powers our platform. Optimize performance and reliability.",
  },
]

const departments = ["All", "Engineering", "Design", "Product", "Marketing", "Infrastructure"]
const levels = ["All", "Junior", "Mid-level", "Senior"]

const cultureValues = [
  {
    title: "Innovation",
    description: "We encourage creative thinking and experimentation to solve complex problems.",
  },
  {
    title: "Collaboration",
    description: "Success comes from working together across teams and sharing ideas openly.",
  },
  {
    title: "Growth",
    description: "We invest in our team members' professional development and career growth.",
  },
  {
    title: "Impact",
    description: "We build products that make a meaningful difference in people's lives.",
  },
]

const benefits = [
  {
    icon: "💰",
    title: "Competitive Compensation",
    description: "Industry-leading salaries and equity packages for all levels.",
  },
  {
    icon: "🏥",
    title: "Health & Wellness",
    description: "Comprehensive health, dental, and vision coverage for you and your family.",
  },
  {
    icon: "🏠",
    title: "Remote Friendly",
    description: "Work from anywhere with flexible schedules that fit your life.",
  },
  {
    icon: "📚",
    title: "Learning & Development",
    description: "Annual budget for courses, conferences, and professional development.",
  },
  {
    icon: "⏱️",
    title: "Time Off",
    description: "Generous vacation policy, paid parental leave, and sabbatical options.",
  },
  {
    icon: "🎉",
    title: "Team Events",
    description: "Regular team outings, retreats, and celebrations throughout the year.",
  },
]

export default function CareersClientPage() {
  const [selectedDept, setSelectedDept] = useState("All")
  const [selectedLevel, setSelectedLevel] = useState("All")

  const filteredJobs = jobs.filter((job) => {
    const deptMatch = selectedDept === "All" || job.department === selectedDept
    const levelMatch = selectedLevel === "All" || job.level === selectedLevel
    return deptMatch && levelMatch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-24 md:py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                Build the Future With Us
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Join a team of passionate innovators dedicated to creating products that matter. We believe in fostering
                creativity, collaboration, and continuous growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-3 bg-primary-foreground text-primary font-semibold rounded-full hover:bg-primary-foreground/90 transition">
                  View Open Roles
                </button>
                <button className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-full hover:bg-primary-foreground/10 transition">
                  Learn About Us
                </button>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <div className="w-full h-96 bg-primary-foreground/10 rounded-2xl backdrop-blur-sm border border-primary-foreground/20 flex items-center justify-center">
                <div className="text-center text-primary-foreground/50">
                  <p className="text-sm font-medium">Team Photo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Open Positions</h2>
            <p className="text-lg text-muted-foreground">We're always looking for talented people to join our team.</p>
          </div>

          {/* Filters */}
          <div className="mb-8 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Department</label>
              <div className="flex flex-wrap gap-2">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 rounded-full font-medium transition ${
                      selectedDept === dept
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:bg-muted"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Experience Level</label>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 rounded-full font-medium transition ${
                      selectedLevel === level
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:bg-muted"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card key={job.id} className="p-6 hover:shadow-lg transition cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                      <p className="text-muted-foreground mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{job.location}</Badge>
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge variant="outline">{job.level}</Badge>
                      </div>
                    </div>
                    <Button className="self-start md:self-center">Apply Now</Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No positions match your filters.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Culture</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              We believe that great products come from great teams. Our culture is built on trust, creativity, and a
              shared commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureValues.map((value, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Join Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer a comprehensive benefits package designed to support your wellbeing and success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">Ready to make an impact?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We'd love to hear from you. Explore open positions and apply today.
          </p>
          <Button size="lg" className="rounded-full">
            Browse Open Positions
          </Button>
        </div>
      </section>
    </div>
  )
}
