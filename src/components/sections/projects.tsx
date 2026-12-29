"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AI Voice Receptionist For a Restaurant",
    description: "Built a sophisticated n8n workflow that integrates ElevenLabs, Gemini and Google Workspace for automated content generation and reporting.",
    techStack: ["n8n", "ElevenLabs", "Google API", "Vector Database", "RAG", "AI Agents", "LangChain"],
    liveLink: "https://drive.google.com/file/d/1YASMbaOWXAyMw4gae8gqrQpuzY721C52/view?usp=drive_link",
    githubLink: "https://github.com/Chigbo-max/ai-voice-receptionist.git",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1779953338/Build_an_AI_Receptionist_for_Your_Business_24_7_Customer_Support_nfoc9o.jpg",
  },
  {
    title: "AI Telegram Chatbot for Real Estate Company",
    description: "Built an advanced AI-powered real estate assistant using n8n, Telegram, Supabase Vector Store, Cohere embeddings, and Google Workspace integrations. Developed a RAG-based chatbot capable of handling property inquiries, lead qualification, appointment scheduling, agent assignment, and automated customer engagement with memory-aware conversations and vector search capabilities.",
    techStack: ["n8n", "Telegram API", "Supabase", "Cohere Embeddings", "Google Calendar API", "Google Sheets API", "Google Drive API", "Vector Database", "RAG", "AI Agents", "LangChain", "HTTP API Integration"],
    liveLink: "https://drive.google.com/file/d/1qBy_tbw1FZNUeEuNJHXtKRkJuM542e-u/view?usp=sharing",
    githubLink: "https://github.com/Chigbo-max/ai-telegram-real-estate-chatbot.git",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1779975398/Boost_Your_Real_Estate_Business_with_AI_Chatbots_zmkyj2.jpg",
  },
  {
    title: "Automated Hiring System",
    description: "Built an n8n-powered platform that takes candidates from application to hiring decision with minimal manual work. It blocks duplicate applications, scores each CV with an AI agent (0-100 with justification), books interviews via Cal.com, alerts recruiters by email and Slack, sends Hire or Reject emails, flags workflow failures, and tracks everything in Google Sheets.",
    techStack: ["n8n", "AI Agents", "Cal.com", "Slack", "Google Sheets", "Knowledge Base", "Email Automation", "Supabase", "RAG"],
    liveLink: "https://youtu.be/lPF9Yd7JyZw",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1798526856/Screenshot_2026-12-28_at_17.24.30_yzfaue.png",
  },
  {
    title: "Lead Follow-Up and Booking System for a VA Agency",
    description: "Built a complete GoHighLevel system covering a branded landing page, enquiry form, confirmations by preferred channel, discovery call booking with reminders, and urgency-based follow-ups. The team manages every lead in one pipeline with tasks, internal alerts and a reporting dashboard.",
    techStack: ["GoHighLevel", "CRM Pipeline", "Workflow Automation", "Landing Page", "Calendar Booking", "Reporting Dashboard"],
    liveLink: "https://youtu.be/j03t-vCdhME",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1798526885/Screenshot_2026-11-09_at_10.32.30_lqkkqa.png",
  },
  {
    title: "Pharmaceutical Change Management & Compliance Tracker",
    description: "Designed a simple, centralized Airtable system for tracking product and manufacturing process changes from initiation to closure. It gives non-technical users clear visibility into assessments, action items, effectiveness checks, blockers, overdue tasks and changes ready for closure.",
    techStack: ["Airtable", "Change Management", "Compliance Tracking"],
    liveLink: "https://youtu.be/FbUXqC_W-kw",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/f_auto/q_auto/Screenshot_2026-12-29_at_07.57.13_naxc44.png",
  },
  {
    title: "End-to-End Property Management Automation",
    description: "Designed an automation solution for Keystone Estates, which oversees 12 residential properties across three cities, to cut repetitive admin work and invoice errors, speed up maintenance response and give management better visibility into daily operations.",
    techStack: ["Airtable", "Zapier", "Slack", "Forms"],
    liveLink: "https://www.youtube.com/watch?v=TYDGE1n67yE",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/f_auto/q_auto/Screenshot_2026-10-12_at_20.46.31_qyjmr3.png",
  },
  {
    title: "Integrated Property Management Workflow & Systems Architecture",
    description: "Designed a Monday.com operations system for Koka Shortlet, a short-term rental business in the UK and Thailand. It centralizes fragmented processes across Maintenance, Guest Experience, and Procurement & Inventory, improving collaboration and task execution while giving management real-time visibility.",
    techStack: ["Monday.com", "Workflow Design", "Systems Architecture"],
    liveLink: "https://youtu.be/sP4NHjIdBsg",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/f_auto/q_auto/Screenshot_2026-10-20_at_19.54.00_wpg7nr.png",
  },
  {
    title: "EaziPurse - Digital Wallet Application",
    description: "Designed and implemented a scalable full-stack wallet system with secure JWT authentication, role-based access, real-time transaction workflows, and containerized deployment with Docker and PostgreSQL database management.",
    techStack: ["Python", "Django", "Docker", "PostgreSQL", "ReactJs", "RTKQuery"],
    liveLink: "https://eazipurse-ng.onrender.com/",
    githubLink: "https://github.com/Chigbo-max/EaziPurse",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1776257837/eazipurse_dash_gyp91f.png",
  },
  {
    title: "Real-time Chat Application",
    description: "Developed a full-stack real-time communication platform using React and Socket.io with end-to-end encryption.",
    techStack: ["Node.js", "GraphQL", "MongoDB", "React"],
    liveLink: "https://our-chat-uyim.onrender.com/",
    githubLink: "https://github.com/Chigbo-max/chat-app/",
    image: "https://res.cloudinary.com/duprqhkbv/image/upload/v1779953353/Chat_Logo_Png_da0axp.jpg",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container">
        <div className="space-y-12">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="max-w-[700px] text-muted-foreground md:text-xl"
            >
              A selection of my recent work, ranging from backend architectures to AI-powered
              automation tools and modern web applications.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex h-full flex-col overflow-hidden border bg-card transition-all hover:shadow-xl hover:-translate-y-1">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      priority
                    />
                  </div>
                  <CardHeader className="flex-1 space-y-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {project.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="gap-2 border-t p-4">
                    <Button asChild size="sm" className="w-full">
                      <Link href={project.liveLink} target="_blank">
                        <ExternalLink className="mr-2 h-4 w-4" /> Demo
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="w-full">
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
