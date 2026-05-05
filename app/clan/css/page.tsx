import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddCSSDialog } from '@/components/clan/add-css-dialog'
import { CSSCard } from '@/components/clan/css-card'
import { Palette } from 'lucide-react'

export default async function CSSPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const discordId = user?.user_metadata?.provider_id || user?.user_metadata?.sub
  
  // Get current user's member record
  const { data: currentMember } = await supabase
    .from('members')
    .select('id')
    .eq('discord_id', discordId)
    .single()
  
  // Get all CSS skins with submitter info
  const { data: skins } = await supabase
    .from('css_skins')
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
            CSS SKINS
          </h1>
          <p className="text-muted-foreground">
            Custom Kirka.io themes and skins shared by our clan.
          </p>
        </div>
        {currentMember && <AddCSSDialog memberId={currentMember.id} />}
      </div>
      
      {/* How to use */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">How to use CSS skins in Kirka.io</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Install a browser extension like Stylus or User CSS</li>
            <li>Create a new style for kirka.io</li>
            <li>Copy and paste the CSS code from below</li>
            <li>Save and enjoy your custom look!</li>
          </ol>
        </CardContent>
      </Card>
      
      {skins && skins.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {skins.map((skin) => (
            <CSSCard 
              key={skin.id} 
              skin={skin}
              currentMemberId={currentMember?.id}
            />
          ))}
        </div>
      ) : (
        <Card className="bg-secondary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-center text-muted-foreground">
              <Palette className="w-6 h-6" />
              No CSS Skins Yet
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground pb-8">
            Be the first to share a custom Kirka.io skin with the clan!
          </CardContent>
        </Card>
      )}
    </div>
  )
}
