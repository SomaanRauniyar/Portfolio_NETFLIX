import { DataInsightForm } from '@/components/data-insight-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function DataInsightPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          DataInsight Pro
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          An LLM-powered business analyst at your fingertips. Use the tool below for a quick summary or visit my full-featured data analysis platform.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <DataInsightForm />

        <Card className="mt-12">
            <CardHeader>
                <CardTitle className="font-headline">
                    Advanced Data Analysis Platform
                </CardTitle>
                <CardDescription>
                    For more advanced capabilities including accelerated analysis with Groq, Pinecone, and Cohere, visit my standalone data analysis application.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="https://frontend-latestversion2.onrender.com/#upload-data" target="_blank" rel="noopener noreferrer">
                        Visit Full Platform
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
