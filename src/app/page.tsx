import { Dashboard } from '@/components/dashboard/main';
import { Logo } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 flex items-center">
            <Logo className="h-8 w-8 text-primary" />
            <span className="ml-2 text-xl font-bold font-headline text-primary">
              SensorSight
            </span>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Dashboard />
      </main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-16 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground">
            Built with Next.js and Firebase.
          </p>
        </div>
      </footer>
    </div>
  );
}
