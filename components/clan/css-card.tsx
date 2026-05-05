'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Check, Trash2, Palette, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'

interface CSSData {
  id: string
  title: string
  description: string | null
  css_code: string
  preview_image: string | null
  submitted_by: string
  created_at: string
  submitter: {
    discord_username: string
    discord_avatar: string | null
  } | null
}

interface CSSCardProps {
  skin: CSSData
  currentMemberId?: string
}

export function CSSCard({ skin, currentMemberId }: CSSCardProps) {
  const [copied, setCopied] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const router = useRouter()
  
  const copyCode = async () => {
    await navigator.clipboard.writeText(skin.css_code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this CSS skin?')) return
    
    setIsDeleting(true)
    const supabase = createClient()
    
    await supabase.from('css_skins').delete().eq('id', skin.id)
    router.refresh()
  }
  
  const isOwner = currentMemberId === skin.submitted_by
  
  return (
    <Card className="overflow-hidden hover:border-primary/50 transition-colors">
      {skin.preview_image ? (
        <div className="relative h-48 bg-secondary">
          <Image
            src={skin.preview_image}
            alt={skin.title}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="h-48 bg-secondary/50 flex items-center justify-center">
          <Palette className="w-16 h-16 text-muted-foreground/30" />
        </div>
      )}
      
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{skin.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {skin.description && (
          <p className="text-sm text-muted-foreground">{skin.description}</p>
        )}
        
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full justify-between"
            onClick={() => setExpanded(!expanded)}
          >
            <span>View CSS Code</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          
          {expanded && (
            <div className="relative">
              <pre className="p-3 bg-secondary rounded-md text-xs overflow-x-auto max-h-64 overflow-y-auto">
                <code>{skin.css_code}</code>
              </pre>
              <Button 
                size="sm" 
                className="absolute top-2 right-2"
                onClick={copyCode}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {skin.submitter?.discord_avatar ? (
            <Image
              src={skin.submitter.discord_avatar}
              alt=""
              width={20}
              height={20}
              className="rounded-full"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-primary/20" />
          )}
          <span>{skin.submitter?.discord_username || 'Unknown'}</span>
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
