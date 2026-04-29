export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          This spam detection tool uses machine learning analysis. While it&apos;s helpful for 
          identifying common spam patterns, always use your own judgment when evaluating emails.
        </p>
        <p className="text-xs text-muted-foreground mt-4">
          © 2024 AI Spam Detector. Never share your passwords or sensitive information via email.
        </p>
      </div>
    </footer>
  );
}
