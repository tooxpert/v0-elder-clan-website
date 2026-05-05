'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { LogOut, Shield } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface Member {
  id: string
  discord_id: string
  discord_username: string
  discord_avatar: string | null
  quote: string
  is_elder_member: boolean
}

export function ClanHeader({ member }: { member: Member }) {
  const router = useRouter()
  
  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }
  
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        <Link href="/clan" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-[family-name:var(--font-display)] text-xl">
            ELDER CLAN
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {member.discord_avatar ? (
              <Image
                src={member.discord_avatar}
                alt={member.discord_username}
                width={32}
                height={32}
                className="rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-medium text-primary">
                  {member.discord_username[0].toUpperCase()}
                </span>
              </div>
            )}
            <span className="text-sm font-medium hidden sm:block">
              {member.discord_username}
            </span>
          </div>
          
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
