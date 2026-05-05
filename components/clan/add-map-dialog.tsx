'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Loader2 } from 'lucide-react'

interface AddMapDialogProps {
  memberId: string
}

export function AddMapDialog({ memberId }: AddMapDialogProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    map_code: '',
    image_url: '',
  })
  const router = useRouter()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    const supabase = createClient()
    
    const { error } = await supabase.from('maps').insert({
      title: formData.title,
      description: formData.description || null,
      map_code: formData.map_code,
      image_url: formData.image_url || null,
      submitted_by: memberId,
    })
    
    setIsLoading(false)
    
    if (!error) {
      setOpen(false)
      setFormData({ title: '', description: '', map_code: '', image_url: '' })
      router.refresh()
    }
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Map
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share a Custom Map</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Map Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Epic Sniper Arena"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="map_code">Map Code</Label>
            <Input
              id="map_code"
              value={formData.map_code}
              onChange={(e) => setFormData({ ...formData, map_code: e.target.value })}
              placeholder="e.g., ABC123"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the map..."
              className="resize-none"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="image_url">Preview Image URL (optional)</Label>
            <Input
              id="image_url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://..."
              type="url"
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add Map'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
