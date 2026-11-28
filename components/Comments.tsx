'use client'

import { Comments as CommentsComponent } from 'pliny/comments'
import { useState } from 'react'
import siteMetadata from '@/data/siteMetadata'

export default function Comments({ slug }: { slug: string }) {
  const [loadComments, setLoadComments] = useState(false)

  if (!siteMetadata.comments?.provider) {
    return null
  }
  return (
    <>
      {loadComments ? (
        <CommentsComponent commentsConfig={siteMetadata.comments} slug={slug} />
      ) : (
        <button
          type="button"
          onClick={() => setLoadComments(true)}
          className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-green transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97]"
        >
          Load comments
        </button>
      )}
    </>
  )
}
