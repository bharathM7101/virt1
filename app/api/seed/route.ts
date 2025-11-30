import { NextResponse } from "next/server";
import { db } from "@/firebase/admin";

export async function POST() {
  try {
    const sampleInterviews = [
      {
        userId: "sample-user-1",
        role: "Frontend Developer",
        type: "Technical",
        techstack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
        level: "Junior",
        questions: [
          "What is React and why is it popular?",
          "Explain the difference between props and state",
          "What are React hooks?",
          "How does TypeScript improve JavaScript development?",
          "What is the virtual DOM?",
        ],
        finalized: true,
        createdAt: new Date().toISOString(),
      },
      {
        userId: "sample-user-2",
        role: "Full Stack Developer",
        type: "Mixed",
        techstack: ["Node.js", "Express", "MongoDB", "React"],
        level: "Mid",
        questions: [
          "Explain the difference between SQL and NoSQL databases",
          "What is REST API and how does it work?",
          "How do you handle authentication in a web application?",
          "What is middleware in Express.js?",
          "Explain the concept of async/await in JavaScript",
        ],
        finalized: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        userId: "sample-user-3",
        role: "Backend Developer",
        type: "Technical",
        techstack: ["Python", "Django", "PostgreSQL", "Redis"],
        level: "Senior",
        questions: [
          "How do you optimize database queries?",
          "Explain caching strategies",
          "What is database indexing?",
          "How do you handle scalability in backend systems?",
          "Explain microservices architecture",
        ],
        finalized: true,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
      {
        userId: "sample-user-4",
        role: "DevOps Engineer",
        type: "Technical",
        techstack: ["Docker", "Kubernetes", "AWS", "Jenkins"],
        level: "Mid",
        questions: [
          "What is containerization and why is it important?",
          "Explain CI/CD pipeline",
          "How do you monitor application performance?",
          "What is infrastructure as code?",
          "Explain the difference between Docker and Kubernetes",
        ],
        finalized: true,
        createdAt: new Date(Date.now() - 259200000).toISOString(),
      },
      {
        userId: "sample-user-5",
        role: "UI/UX Designer",
        type: "Behavioral",
        techstack: ["Figma", "Adobe XD", "Photoshop"],
        level: "Junior",
        questions: [
          "What is your design process?",
          "How do you handle user feedback?",
          "Explain the importance of accessibility in design",
          "What tools do you use for prototyping?",
          "How do you stay updated with design trends?",
        ],
        finalized: true,
        createdAt: new Date(Date.now() - 345600000).toISOString(),
      },
    ];

    const batch = db.batch();
    
    for (const interview of sampleInterviews) {
      const docRef = db.collection("interviews").doc();
      batch.set(docRef, interview);
    }

    await batch.commit();

    return NextResponse.json({
      success: true,
      message: `Successfully created ${sampleInterviews.length} sample interviews`,
    });
  } catch (error) {
    console.error("Error seeding data:", error);
    return NextResponse.json(
      { success: false, error: "Failed to seed data" },
      { status: 500 }
    );
  }
}
