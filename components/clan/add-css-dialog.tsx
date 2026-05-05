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

interface AddCSSDialogProps {
  memberId: string
}

export function AddCSSDialog({ memberId }: AddCSSDialogProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    css_code: '',
    preview_image: '',
  })
  const router = useRouter()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    const supabase = createClient()
    
    const { error } = await supabase.from('css_skins').insert({
      title: formData.title,
      description: formData.description || null,
      css_code: formData.css_code,
      preview_image: formData.preview_image || null,
      submitted_by: memberId,
    })
    
    setIsLoading(false)
    
    if (!error) {
      setOpen(false)
      setFormData({ title: '', description: '', css_code: '', preview_image: '' })
      router.refresh()
    }
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Skin
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Share a CSS Skin</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Skin Name</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Neon Glow Theme"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Input
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What does this skin change?"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="css_code">CSS Code</Label>
            <Textarea
              id="css_code"
              value={formData.css_code}
              onChange={(e) => setFormData({ ...formData, css_code: e.target.value })}
              placeholder="/* Your CSS code here */"
              className="font-mono text-sm min-h-32 resize-none"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="preview_image">Preview Image URL (optional)</Label>
            <Input
              id="preview_image"
              value={formData.preview_image}
              onChange={(e) => setFormData({ ...formData, preview_image: e.target.value })}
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
                'Add Skin'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
