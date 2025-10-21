import { Search, Home } from 'lucide-react'
import { Button } from '@/ui/components/button'
import { PageContainer, PageContent } from '@/ui/components/page-layout'
import { EmptyState } from '@/ui/components/empty-state'
import Link from 'next/link'

export default function NotFound() {
  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          <EmptyState
            icon={Search}
            title="Página não encontrada"
            description="A página que você está procurando não existe ou foi movida."
          />
          
          <div className="flex justify-center mt-6">
            <Button asChild>
              <Link href="/" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Voltar ao início
              </Link>
            </Button>
          </div>
        </div>
      </PageContent>
    </PageContainer>
  )
}
