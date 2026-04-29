'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import { Lightbulb } from 'lucide-react';
import AnalysisResult from './analysis-result';
import ExampleButtons from './example-buttons';

const SPAM_SAMPLES = {
  spam: `Subject: You've Won $1,000,000!!! CLAIM NOW!!!

Congratulations! You have been selected as a winner! Click the link below to claim your prize immediately. Don't delay, your prize expires in 24 hours!

Click here to claim: www.spam-link-12345.ru

This offer is exclusive and time-limited!`,
  
  normal: `Subject: Project Update - Q2 Deliverables

Hi team,

I wanted to follow up on our Q2 deliverables. I've reviewed the timeline and everything looks on track. Please let me know if you have any concerns.

Best regards,
John`,
};

interface AnalysisData {
  isSpam: boolean;
  confidence: number;
  keywords: string[];
  riskFactors: string[];
}

export default function SpamDetector() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisData | null>(null);

  const analyzeEmail = async () => {
    if (!email.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("https://email-detecting-ai.vercel.app/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: email })
      });

      const data = await res.json();

      setResult({
        isSpam: data.isSpam,
        confidence: data.confidence,
        keywords: [],
        riskFactors: []
      });

    } catch (error) {
      console.error("Error:", error);
    }

    setLoading(false);
  };

  const handleLoadExample = (type: 'spam' | 'normal') => {
    setEmail(SPAM_SAMPLES[type]);
    setResult(null);
  };

  const handleClear = () => {
    setEmail('');
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid gap-6">

        {/* Input */}
        <Card className="p-6 border border-border">
          <label className="block text-sm font-semibold mb-2">
            Email Content
          </label>

          <Textarea
            placeholder="Paste email here..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-40 resize-none"
          />

          <div className="mt-6 flex gap-3">
            <Button
              onClick={analyzeEmail}
              disabled={loading || !email.trim()}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Spinner className="w-4 h-4 mr-2" />
                  Analyzing...
                </>
              ) : (
                'Analyze Email'
              )}
            </Button>

            <Button onClick={handleClear} variant="outline">
              Clear
            </Button>
          </div>

          <ExampleButtons onLoadExample={handleLoadExample} />
        </Card>

        {/* Loading */}
        {loading && (
          <Card className="p-12 text-center">
            <Spinner className="w-8 h-8 mx-auto mb-4" />
            <p>Analyzing...</p>
          </Card>
        )}

        {/* Result */}
        {result && !loading && (
          <AnalysisResult result={result} />
        )}

        {/* Empty */}
        {!result && !loading && (
          <Card className="p-12 text-center">
            <Lightbulb className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Paste an email to analyze</p>
          </Card>
        )}
      </div>
    </div>
  );
}