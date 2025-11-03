'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Bot, Loader2, BarChart } from 'lucide-react';

import { getAnalysis } from '@/app/datainsight/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Analyze Data
    </Button>
  );
}

const initialState = {
  message: '',
  errors: null,
  summary: '',
};

export function DataInsightForm() {
  const [state, formAction] = useFormState(getAnalysis, initialState);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Bot /> DataInsight Pro
          </CardTitle>
          <CardDescription>
            Enter a link to a public dataset (e.g., CSV on GitHub) and our AI will provide a summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Input
                id="dataLink"
                name="dataLink"
                type="url"
                placeholder="https://.../data.csv"
                required
              />
              {state.errors?.dataLink && (
                <p className="text-sm text-destructive">{state.errors.dataLink.join(', ')}</p>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline">Analysis Result</CardTitle>
          <CardDescription>The summary of your data will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {state.summary ? (
            <div className="text-sm text-muted-foreground prose prose-invert max-w-none">
              <p>{state.summary}</p>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <BarChart className="mx-auto h-12 w-12 mb-4" />
              <p>Awaiting data for analysis...</p>
              {state.message && state.message !== 'Success' && <p className="text-sm text-destructive mt-2">{state.message}</p>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
