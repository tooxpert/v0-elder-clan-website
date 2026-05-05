'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { DiscordIcon } from '@/components/icons/discord-icon'
import Link from 'next/link'

export default function LoginPage() {
  const handleDiscordLogin = async () => {
    const supabase = createClient()
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'discord',
      options: {
        redirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? 
          `${window.location.origin}/auth/callback`,
        scopes: 'identify guilds.members.read',
      },
    })
    
    if (error) {
      console.error('[v0] Discord login error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="mb-6">
            <h1 className="font-[family-name:var(--font-display)] text-4xl text-foreground mb-2">
              CLAN ACCESS
            </h1>
            <p className="text-muted-foreground">
              Login with Discord to access the Elder Clan section
            </p>
          </div>
          
          <div className="mb-6 p-4 bg-secondary/50 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">
              You must have the <span className="text-primary font-semibold">Elder Members</span> role 
              in our Discord server to access the clan section.
            </p>
          </div>
          
          <Button 
            onClick={handleDiscordLogin}
            className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white gap-2 py-6"
          >
            <DiscordIcon className="w-5 h-5" />
            Login with Discord
          </Button>
          
          <div className="mt-6 pt-6 border-t border-border">
            <Link 
              href="/" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
