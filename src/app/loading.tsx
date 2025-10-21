import { PageContainer, PageContent } from '@/ui/components/page-layout'
import { LoadingState } from '@/ui/components/loading-state'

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
