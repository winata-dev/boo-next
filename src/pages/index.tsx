import Head from "next/head"
import { useEffect, useMemo, useState } from "react"
import type { GetStaticProps } from "next"
import {
  communityHighlight,
  featuredQuestion as featuredQuestionData,
  feedPosts as feedPostsData,
  relatedQuestions as relatedQuestionsData,
  universes as universesData,
  type FeedPost,
  type Question,
  type Universe,
} from "@/data/mockData"
import {
  MobileDrawer,
  RelatedColumn,
  SideNav,
  TopBar,
  UniverseRail,
  MainColumn,
} from "@/components/layoutParts"

type HomeProps = {
  universes: Universe[]
  featuredQuestion: Question
  related: Question[]
  posts: FeedPost[]
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => ({
  props: {
    universes: universesData,
    featuredQuestion: featuredQuestionData,
    related: relatedQuestionsData,
    posts: feedPostsData,
  },
})

export default function Home({
  universes: initialUniverses,
  featuredQuestion: initialFeatured,
  related: initialRelated,
  posts: initialPosts,
}: HomeProps) {
  const [universes, setUniverses] = useState(initialUniverses)
  const [featuredQuestion, setFeaturedQuestion] = useState(initialFeatured)
  const [related, setRelated] = useState(initialRelated)
  const [posts, setPosts] = useState(initialPosts)
  const [sortMode, setSortMode] = useState<"best" | "new">("best")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let active = true
    const hydrateFromApi = async () => {
      try {
        const [universeRes, questionRes, relatedRes, feedRes] =
          await Promise.all([
            fetch("/api/universes"),
            fetch("/api/question"),
            fetch("/api/related"),
            fetch("/api/feed"),
          ])

        if (!active) return

        if (universeRes.ok) {
          const payload = await universeRes.json()
          setUniverses(payload.universes ?? initialUniverses)
        }
        if (questionRes.ok) {
          const payload = await questionRes.json()
          setFeaturedQuestion(payload.featured ?? initialFeatured)
        }
        if (relatedRes.ok) {
          const payload = await relatedRes.json()
          setRelated(payload.related ?? initialRelated)
        }
        if (feedRes.ok) {
          const payload = await feedRes.json()
          setPosts(payload.posts ?? initialPosts)
        }
      } catch (error) {
        console.error("Failed to refresh mock data", error)
      }
    }

    hydrateFromApi()
    return () => {
      active = false
    }
  }, [initialFeatured, initialPosts, initialRelated, initialUniverses])

  const orderedPosts = useMemo(() => {
    const cloned = [...posts]
    if (sortMode === "new") {
      return cloned.sort((a, b) => a.daysAgo - b.daysAgo)
    }
    return cloned.sort((a, b) => b.likes - a.likes)
  }, [posts, sortMode])

  return (
    <>
      <Head>
        <title>Boo</title>
      </Head>
      <div className="min-h-screen bg-[#050507] text-white">
        <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-5">
          <TopBar onMenuToggle={() => setMenuOpen((v) => !v)} />
        </div>
        <div className="mx-auto flex w-full flex-col gap-6 px-5 pb-14 pt-28 max-w-[1400px]">
          <div className="relative flex gap-6 lg:h-[calc(100vh-180px)] lg:overflow-hidden">
            <SideNav className="hidden lg:flex" />
            <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
            <section className="flex w-full flex-col items-start gap-6 lg:flex-row">
              <UniverseRail universes={universes} />
              <MainColumn
                featured={featuredQuestion}
                posts={orderedPosts}
                sortMode={sortMode}
                onSortChange={setSortMode}
                highlight={communityHighlight}
              />
              <RelatedColumn related={related} />
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
