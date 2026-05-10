import { PrismaClient } from "@prisma/client";

import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const hashedPassword =
    await bcrypt.hash("123456", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const teacher =
    await prisma.user.create({
      data: {
        name: "Teacher User",
        email: "teacher@gmail.com",
        password: hashedPassword,
        role: "TEACHER",
      },
    });

  const student =
    await prisma.user.create({
      data: {
        name: "Student User",
        email: "student@gmail.com",
        password: hashedPassword,
        role: "STUDENT",
      },
    });

  const course =
    await prisma.course.create({
      data: {
        title: "React Fundamentals",
        description:
          "Complete React.js beginner course",
        thumbnail:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee",

        category: "Frontend Development",
        teacherId: teacher.id,
      },
    });

  const lesson1 =
    await prisma.lesson.create({
      data: {
        title: "Introduction to React",
        courseId: course.id,
      },
    });

  const lesson2 =
    await prisma.lesson.create({
      data: {
        title: "React Components",
        courseId: course.id,
      },
    });

  const quiz = await prisma.quiz.create({
    data: {
      title: "React Basics Quiz",
      duration: 15,
      difficulty: "BEGINNER",
      courseId: course.id,
    },
  });

  await prisma.question.createMany({
    data: [
      {
        question:
          "What is React?",
        optionA: "Database",
        optionB: "Frontend Library",
        optionC: "Backend Framework",
        optionD: "Programming Language",

        correctAnswer:
          "Frontend Library",

        quizId: quiz.id,
      },

      {
        question:
          "Who developed React?",
        optionA: "Google",
        optionB: "Microsoft",
        optionC: "Facebook",
        optionD: "Amazon",

        correctAnswer:
          "Facebook",

        quizId: quiz.id,
      },
    ],
  });

  await prisma.lessonProgress.create({
    data: {
      userId: student.id,
      lessonId: lesson1.id,
    },
  });

  console.log(
    "Database seeded successfully"
  );
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
