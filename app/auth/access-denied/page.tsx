import { Button } from '@/components/ui/button'
import { DiscordIcon } from '@/components/icons/discord-icon'
import { ShieldX } from 'lucide-react'
import Link from 'next/link'

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-card border border-border rounded-lg p-8">
          <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldX className="w-8 h-8 text-destructive" />
          </div>
          
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-foreground mb-2">
            ACCESS DENIED
          </h1>
          <p className="text-muted-foreground mb-6">
            You don&apos;t have the Elder Members role in our Discord server.
          </p>
          
          <div className="p-4 bg-secondary/50 rounded-lg border border-border mb-6">
            <p className="text-sm text-muted-foreground">
              To access the clan section, you need to be a verified member of the Elder Clan 
              with the <span className="text-primary font-semibold">Elder Members</span> role.
            </p>
          </div>
          
          <div className="flex flex-col gap-3">
            <Button asChild className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white gap-2">
              <a href="https://discord.gg/NdhYzYm6a" target="_blank" rel="noopener noreferrer">
                <DiscordIcon className="w-5 h-5" />
                Join Our Discord
              </a>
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
