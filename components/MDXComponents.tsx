import TOCInline from 'pliny/ui/TOCInline'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import CodeBlock from './CodeBlock'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import LeadMagnet from './LeadMagnet'
import FaqSchema from './FaqSchema'

export const components: MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  pre: CodeBlock,
  table: TableWrapper,
  BlogNewsletterForm,
  LeadMagnet,
  FaqSchema,
}
