'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Quote, Loader2 } from 'lucide-react'

interface QuoteEditorProps {
  memberId: string
  currentQuote: string
}

export function QuoteEditor({ memberId, currentQuote }: QuoteEditorProps) {
  const [quote, setQuote] = useState(currentQuote)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const router = useRouter()
  
  const handleSave = async () => {
    setIsLoading(true)
    setMessage(null)
    
    const supabase = createClient()
    
    const { error } = await supabase
      .from('members')
      .update({ quote })
      .eq('id', memberId)
    
    setIsLoading(false)
    
    if (error) {
      setMessage({ type: 'error', text: 'Failed to update quote. Try again.' })
    } else {
      setMessage({ type: 'success', text: 'Quote updated successfully!' })
      router.refresh()
    }
  }
  
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Quote className="w-5 h-5 text-primary" />
          Your Quote
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Share your wisdom, a funny moment, or your clan motto..."
          className="min-h-24 resize-none"
          maxLength={280}
        />
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {quote.length}/280 characters
          </span>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Quote'
            )}
          </Button>
        </div>
        {message && (
          <p className={`text-sm ${message.type === 'success' ? 'text-green-500' : 'text-destructive'}`}>
            {message.text}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
