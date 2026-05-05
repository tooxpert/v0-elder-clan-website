import { createClient } from '@/lib/supabase/server'
import { QuoteEditor } from '@/components/clan/quote-editor'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

export default async function QuotesPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const discordId = user?.user_metadata?.provider_id || user?.user_metadata?.sub
  
  // Get current user's member record
  const { data: currentMember } = await supabase
    .from('members')
    .select('*')
    .eq('discord_id', discordId)
    .single()
  
  // Get all members with quotes
  const { data: members } = await supabase
    .from('members')
    .select('*')
    .neq('quote', '')
    .order('updated_at', { ascending: false })
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-foreground mb-2">
          CLAN QUOTES
        </h1>
        <p className="text-muted-foreground">
          Wisdom, humor, and legendary moments from our members.
        </p>
      </div>
      
      {/* Your Quote Section */}
      {currentMember && (
        <QuoteEditor 
          memberId={currentMember.id}
          currentQuote={currentMember.quote || ''}
        />
      )}
      
      {/* All Quotes */}
      <div>
        <h2 className="text-xl font-semibold mb-4">All Member Quotes</h2>
        {members && members.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {members.map((member) => (
              <Card key={member.id} className="bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    {member.discord_avatar ? (
                      <Image
                        src={member.discord_avatar}
                        alt={member.discord_username}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-medium text-primary">
                          {member.discord_username[0].toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <blockquote className="text-foreground italic">
                        &ldquo;{member.quote}&rdquo;
                      </blockquote>
                      <p className="text-sm text-muted-foreground mt-2">
                        - {member.discord_username}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-secondary/30">
            <CardContent className="py-8 text-center text-muted-foreground">
              No quotes yet. Be the first to share your wisdom!
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
