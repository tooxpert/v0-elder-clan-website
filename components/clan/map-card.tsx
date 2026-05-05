'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Check, Trash2, Map } from 'lucide-react'
import Image from 'next/image'

interface MapData {
  id: string
  title: string
  description: string | null
  map_code: string
  image_url: string | null
  submitted_by: string
  created_at: string
  submitter: {
    discord_username: string
    discord_avatar: string | null
  } | null
}

interface MapCardProps {
  map: MapData
  currentMemberId?: string
}

export function MapCard({ map, currentMemberId }: MapCardProps) {
  const [copied, setCopied] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const router = useRouter()
  
  const copyCode = async () => {
    await navigator.clipboard.writeText(map.map_code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this map?')) return
    
    setIsDeleting(true)
    const supabase = createClient()
    
    await supabase.from('maps').delete().eq('id', map.id)
    router.refresh()
  }
  
  const isOwner = currentMemberId === map.submitted_by
  
  return (
    <Card className="overflow-hidden hover:border-primary/50 transition-colors">
      {map.image_url ? (
        <div className="relative h-40 bg-secondary">
          <Image
            src={map.image_url}
            alt={map.title}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="h-40 bg-secondary/50 flex items-center justify-center">
          <Map className="w-12 h-12 text-muted-foreground/30" />
        </div>
      )}
      
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{map.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {map.description && (
          <p className="text-sm text-muted-foreground">{map.description}</p>
        )}
        
        <div className="flex items-center gap-2 p-2 bg-secondary rounded-md">
          <code className="text-sm text-foreground flex-1 truncate">
            {map.map_code}
          </code>
          <Button size="sm" variant="ghost" onClick={copyCode}>
            {copied ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {map.submitter?.discord_avatar ? (
            <Image
              src={map.submitter.discord_avatar}
              alt=""
              width={20}
              height={20}
              className="rounded-full"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-primary/20" />
          )}
          <span>{map.submitter?.discord_username || 'Unknown'}</span>
        </div>
        
        {isOwner && (
          <Button 
            size="sm" 
            variant="ghost" 
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
