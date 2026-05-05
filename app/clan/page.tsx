import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Quote, Map, Palette, Users } from 'lucide-react'
import Link from 'next/link'

export default async function ClanDashboard() {
  const supabase = await createClient()
  
  // Get counts for dashboard stats
  const [membersResult, mapsResult, cssResult] = await Promise.all([
    supabase.from('members').select('id', { count: 'exact' }),
    supabase.from('maps').select('id', { count: 'exact' }),
    supabase.from('css_skins').select('id', { count: 'exact' }),
  ])
  
  // Get quote of the day (random member's quote)
  const { data: quotesData } = await supabase
    .from('members')
    .select('quote, discord_username')
    .neq('quote', '')
    .limit(10)
  
  const randomQuote = quotesData && quotesData.length > 0
    ? quotesData[Math.floor(Math.random() * quotesData.length)]
    : null
  
  const stats = [
    { 
      label: 'Elder Members', 
      value: membersResult.count || 0, 
      icon: Users,
      href: '/clan/members',
      color: 'text-blue-500'
    },
    { 
      label: 'Custom Maps', 
      value: mapsResult.count || 0, 
      icon: Map,
      href: '/clan/maps',
      color: 'text-green-500'
    },
    { 
      label: 'CSS Skins', 
      value: cssResult.count || 0, 
      icon: Palette,
      href: '/clan/css',
      color: 'text-purple-500'
    },
  ]
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-foreground mb-2">
          CLAN HEADQUARTERS
        </h1>
        <p className="text-muted-foreground">
          Welcome back, Elder. Here&apos;s what&apos;s happening in the clan.
        </p>
      </div>
      
      {/* Quote of the Day */}
      {randomQuote && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Quote className="w-5 h-5 text-primary" />
              Quote of the Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <blockquote className="text-lg italic text-foreground">
              &ldquo;{randomQuote.quote}&rdquo;
            </blockquote>
            <p className="text-sm text-muted-foreground mt-2">
              - {randomQuote.discord_username}
            </p>
          </CardContent>
        </Card>
      )}
      
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/clan/quotes">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6">
              <Quote className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Update Your Quote</h3>
              <p className="text-sm text-muted-foreground">
                Share your wisdom with the clan. Your quote might be featured!
              </p>
            </CardContent>
          </Card>
        </Link>
        
        <Link href="/clan/maps">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6">
              <Map className="w-8 h-8 text-green-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Browse Maps</h3>
              <p className="text-sm text-muted-foreground">
                Discover custom Kirka.io maps shared by clan members.
              </p>
            </CardContent>
          </Card>
        </Link>
        
        <Link href="/clan/css">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6">
              <Palette className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">CSS Skins</h3>
              <p className="text-sm text-muted-foreground">
                Customize your Kirka.io experience with community skins.
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
