import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddMapDialog } from '@/components/clan/add-map-dialog'
import { MapCard } from '@/components/clan/map-card'
import { Map } from 'lucide-react'

export default async function MapsPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const discordId = user?.user_metadata?.provider_id || user?.user_metadata?.sub
  
  // Get current user's member record
  const { data: currentMember } = await supabase
    .from('members')
    .select('id')
    .eq('discord_id', discordId)
    .single()
  
  // Get all maps with submitter info
  const { data: maps } = await supabase
    .from('maps')
    .select(`
      *,
      submitter:members(discord_username, discord_avatar)
    `)
    .order('created_at', { ascending: false })
  
  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-foreground mb-2">
            CUSTOM MAPS
          </h1>
          <p className="text-muted-foreground">
            Kirka.io map codes shared by our clan members.
          </p>
        </div>
        {currentMember && <AddMapDialog memberId={currentMember.id} />}
      </div>
      
      {maps && maps.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {maps.map((map) => (
            <MapCard 
              key={map.id} 
              map={map}
              currentMemberId={currentMember?.id}
            />
          ))}
        </div>
      ) : (
        <Card className="bg-secondary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-center text-muted-foreground">
              <Map className="w-6 h-6" />
              No Maps Yet
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground pb-8">
            Be the first to share a custom Kirka.io map with the clan!
          </CardContent>
        </Card>
      )}
    </div>
  )
}
