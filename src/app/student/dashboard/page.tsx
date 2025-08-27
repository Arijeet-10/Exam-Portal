"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, query, where, onSnapshot, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, HelpCircle, BookCheck } from "lucide-react";
import type { Exam } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentDashboard() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only fetch exams that are 'Published' or 'Ongoing'
    const examsQuery = query(
      collection(db, "exams"),
      where("status", "in", ["Published", "Ongoing"])
    );

    const unsubscribe = onSnapshot(examsQuery, async (snapshot) => {
      const examListPromises = snapshot.docs.map(async (doc) => {
        const data = doc.data();
        // To get the question count, we need to query the subcollection.
        const questionsSnapshot = await getDocs(
          collection(db, "exams", doc.id, "questions")
        );
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          duration: data.duration,
          date: data.date,
          status: data.status,
          questionCount: questionsSnapshot.size, // Get the count of questions
        } as Exam;
      });

      const examList = await Promise.all(examListPromises);
      setExams(examList);
      setIsLoading(false);
    });

    // Clean up the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  // Skeleton Loader Component for a cleaner look
  const ExamCardSkeleton = () => (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full mt-2" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center">
          <Skeleton className="h-4 w-4 mr-2" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="flex items-center">
          <Skeleton className="h-4 w-4 mr-2" />
          <Skeleton className="h-4 w-20" />
        </div>
      </CardContent>
      <CardFooter>
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );

  return (
    <div className="container mx-auto max-w-5xl py-8 px-4">
      {/* Centered and more prominent header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Welcome, Student!</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Here are your available exams. Good luck!
        </p>
      </header>

      {isLoading ? (
        // Improved skeleton layout
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ExamCardSkeleton />
          <ExamCardSkeleton />
          <ExamCardSkeleton />
        </div>
      ) : exams.length === 0 ? (
        // More engaging empty state
        <div className="flex flex-col items-center justify-center text-center py-20 px-6 border-2 border-dashed rounded-lg bg-muted/40">
          <BookCheck className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold">No Exams Available Yet</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
            It looks like there are no exams scheduled for you right now. Please check back later!
          </p>
        </div>
      ) : (
        // Refined exam card grid
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <Card
              key={exam.id}
              className="flex flex-col hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold">{exam.title}</CardTitle>
                <CardDescription className="pt-1">{exam.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4 flex-shrink-0" />
                  <span>{exam.duration} minutes</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <HelpCircle className="mr-2 h-4 w-4 flex-shrink-0" />
                  <span>{exam.questionCount || 0} questions</span>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/student/exam/${exam.id}`} className="w-full">
                  {/* Primary button for better visibility */}
                  <Button className="w-full">Start Exam</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}