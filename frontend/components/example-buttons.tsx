import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface ExampleButtonsProps {
  onLoadExample: (type: 'spam' | 'normal') => void;
}

export default function ExampleButtons({ onLoadExample }: ExampleButtonsProps) {
  return (
    <div className="mt-4 pt-4 border-t border-border">
      <p className="text-xs text-muted-foreground mb-3">Try example emails:</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          onClick={() => onLoadExample('spam')}
          variant="outline"
          size="sm"
          className="flex-1 border-destructive/50 hover:bg-destructive/10 text-destructive hover:text-destructive"
        >
          <AlertCircle className="w-4 h-4 mr-2" />
          Try Spam Sample
        </Button>
        
        <Button
          onClick={() => onLoadExample('normal')}
          variant="outline"
          size="sm"
          className="flex-1 border-green-600/50 hover:bg-green-600/10 text-green-600 hover:text-green-600"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Try Legitimate Email
        </Button>
      </div>
    </div>
  );
}
