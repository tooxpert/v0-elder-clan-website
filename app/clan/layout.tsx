import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ClanSidebar } from '@/components/clan/clan-sidebar'
import { ClanHeader } from '@/components/clan/clan-header'

export default async function ClanLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  // Check if user is an elder member
  const discordId = user.user_metadata?.provider_id || user.user_metadata?.sub
  const { data: member } = await supabase
    .from('members')
    .select('*')
    .eq('discord_id', discordId)
    .single()
  
  if (!member || !member.is_elder_member) {
    redirect('/auth/access-denied')
  }
  
  return (
    <div className="min-h-screen bg-background">
      <ClanHeader member={member} />
      <div className="flex">
        <ClanSidebar />
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
