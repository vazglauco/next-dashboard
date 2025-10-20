import { PageContainer, PageContent } from '@/components/ui/page-layout'
import { LoadingState } from '@/components/ui/loading-state'

export default function Loading() {
  return (
    <PageContainer>
      <PageContent>
        <div className="animate-in fade-in-0 duration-300">
          <LoadingState type="cards" rows={6} />
        </div>
      </PageContent>
    </PageContainer>
  )
}