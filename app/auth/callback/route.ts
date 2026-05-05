import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

const DISCORD_GUILD_ID = process.env.DISCORD_GUILD_ID!
const DISCORD_ELDER_ROLE_ID = process.env.DISCORD_ELDER_ROLE_ID!

async function checkDiscordRole(accessToken: string, userId: string): Promise<boolean> {
  try {
    // Get guild member info using the Discord API
    const response = await fetch(
      `https://discord.com/api/v10/users/@me/guilds/${DISCORD_GUILD_ID}/member`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )

    if (!response.ok) {
      console.log('[v0] Discord API response not OK:', response.status)
      return false
    }

    const memberData = await response.json()
    
    // Check if the user has the elder member role
    const hasElderRole = memberData.roles?.includes(DISCORD_ELDER_ROLE_ID)
    console.log('[v0] User roles:', memberData.roles, 'Has elder role:', hasElderRole)
    
    return hasElderRole
  } catch (error) {
    console.error('[v0] Error checking Discord role:', error)
    return false
  }
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/clan'

  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error && data.session) {
      const { user, session } = data
      
      // Get Discord provider token and user info
      const providerToken = session.provider_token
      const discordId = user.user_metadata?.provider_id || user.user_metadata?.sub
      const discordUsername = user.user_metadata?.full_name || user.user_metadata?.name || 'Unknown'
      const discordAvatar = user.user_metadata?.avatar_url
      
      // Check if user has the elder member role
      let isElderMember = false
      if (providerToken && discordId) {
        isElderMember = await checkDiscordRole(providerToken, discordId)
      }
      
      // Upsert member record in the database
      const { error: upsertError } = await supabase
        .from('members')
        .upsert(
          {
            discord_id: discordId,
            discord_username: discordUsername,
            discord_avatar: discordAvatar,
            is_elder_member: isElderMember,
          },
          { onConflict: 'discord_id' }
        )
      
      if (upsertError) {
        console.error('[v0] Error upserting member:', upsertError)
      }
      
      // Redirect based on role
      if (isElderMember) {
        return NextResponse.redirect(`${origin}${next}`)
      } else {
        // User doesn't have the elder role - redirect to access denied
        return NextResponse.redirect(`${origin}/auth/access-denied`)
      }
    }
  }

  return NextResponse.redirect(`${origin}/auth/error`)
}
