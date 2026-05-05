import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-card border border-border rounded-lg p-8">
          <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-foreground mb-2">
            AUTH ERROR
          </h1>
          <p className="text-muted-foreground mb-6">
            Sorry, something went wrong during authentication.
          </p>
          
          {params?.error && (
            <div className="p-4 bg-secondary/50 rounded-lg border border-border mb-6">
              <p className="text-sm text-muted-foreground font-mono">
                Error: {params.error}
              </p>
            </div>
          )}
          
          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/auth/login">
                Try Again
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="w-full">
              <Link href="/">
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
