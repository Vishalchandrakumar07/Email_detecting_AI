import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface AnalysisResultProps {
  result: {
    isSpam: boolean;
    confidence: number;
    keywords: string[];
    riskFactors: string[];
  };
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 70) return 'from-red-500 to-orange-500';
    if (confidence >= 40) return 'from-orange-500 to-yellow-500';
    return 'from-green-500 to-emerald-500';
  };

  const getStatusColor = (isSpam: boolean) => {
    return isSpam ? 'bg-destructive text-destructive-foreground' : 'bg-green-600 text-white';
  };

  return (
    <div className="grid gap-6 animate-in fade-in-50 duration-300">
      {/* Main Result Card */}
      <Card className="p-8 border border-border overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          background: `linear-gradient(135deg, var(--primary), var(--accent))`,
        }} />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            {result.isSpam ? (
              <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0" />
            ) : (
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">Classification Result</p>
              <Badge className={getStatusColor(result.isSpam)}>
                {result.isSpam ? 'SPAM DETECTED' : 'LEGITIMATE EMAIL'}
              </Badge>
            </div>
          </div>

          {/* Confidence Meter */}
          <div className="mb-8">
            <div className="flex items-end justify-between mb-3">
              <label className="text-sm font-semibold text-foreground">Spam Confidence</label>
              <span className="text-2xl font-bold bg-gradient-to-r text-transparent bg-clip-text" 
                    style={{ backgroundImage: `linear-gradient(to right, var(--primary), var(--accent))` }}>
                {result.confidence}%
              </span>
            </div>
            
            <div className="w-full bg-border rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 bg-gradient-to-r ${getConfidenceColor(result.confidence)}`}
                style={{ width: `${result.confidence}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>Safe</span>
              <span>Suspicious</span>
              <span>Spam</span>
            </div>
          </div>

          {/* Risk Factors */}
          {result.riskFactors.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-3">Detected Risk Factors:</p>
              <div className="grid gap-2">
                {result.riskFactors.map((factor, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                  >
                    <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{factor}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Keywords Section */}
      {result.keywords.length > 0 && (
        <Card className="p-6 border border-border">
          <p className="text-sm font-semibold text-foreground mb-4">Suspicious Keywords Detected:</p>
          <div className="flex flex-wrap gap-2">
            {result.keywords.map((keyword, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="bg-destructive/15 text-destructive hover:bg-destructive/25 border-destructive/30"
              >
                {keyword}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Summary */}
      <Card className="p-6 border border-border bg-card/50">
        <h3 className="text-sm font-semibold text-foreground mb-2">Analysis Summary</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {result.isSpam ? (
            <>
              This email exhibits <strong>{result.riskFactors.length + result.keywords.length}</strong> spam
              indicators. We recommend being cautious and not clicking any links or downloading attachments.
              Consider reporting this email to your email provider.
            </>
          ) : (
            <>
              This email appears to be legitimate based on the analysis.
              However, always exercise caution and verify sender information before responding to
              any requests for sensitive information.
            </>
          )}
        </p>
      </Card>
    </div>
  );
}
