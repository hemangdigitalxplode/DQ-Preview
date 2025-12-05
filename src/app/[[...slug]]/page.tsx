import { notFound } from 'next/navigation'
import { getFontClassName } from '@/lib/font'

import ClientView from './view'

import isValidUUID, { COLOR_PALETTES, createElement } from '@/utils'
import { projectService } from '@/services'
import { Project, TemplateSettings } from '@/utils/type'

export async function generateStaticParams() {
  const id = process.env.PROJECT_ID ?? ''
  if (!id) return [{ slug: [] }]

  const project: Project = await projectService.getById(id)
  return (
    project.pages?.map((page) => ({
      slug: page.slug === 'home' ? [] : [page.slug],
    })) ?? [{ slug: [] }]
  )
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params

  const queryId = slug?.[0]

  const slugPath = process.env.PROJECT_ID
    ? (slug ?? []).join('/')
    : slug?.slice(1).join('/')

  const projectId = process.env.PROJECT_ID

  let finalTemplateOrProjectId = projectId

  if (queryId && !projectId) {
    finalTemplateOrProjectId = queryId
  }

  if (!finalTemplateOrProjectId) {
    return (
      <div style={{ color: 'tomato', padding: 16 }}>
        Missing template/project id. Set a cookie templateOrProjectId or env
        DEFAULT_TEMPLATE_OR_PROJECT_ID.
      </div>
    )
  }

  // ---- CASE 1: If finalTemplateOrProjectId is valid UUID then Project template ----
  if (isValidUUID(finalTemplateOrProjectId)) {
    const project: Project = await projectService.getById(
      finalTemplateOrProjectId,
    )

    const fontClassName = getFontClassName(project?.font_family || 'Oswald')

    const templateId =
      (project.template_id as string) || finalTemplateOrProjectId

    const targetSlug = slugPath || 'home'

    const page = project.pages?.find((p) => p.slug === targetSlug)
    if (!page) {
      notFound()
    }

    const theme = COLOR_PALETTES.find((theme) => theme.name == project.theme)

    const elements = await createElement(
      templateId,
      project.global_blocks,
      page.page_blocks,
      'website',
      theme,
    )

    return (
      <ClientView
        initialElements={elements}
        slug={targetSlug}
        id={finalTemplateOrProjectId}
        fontClassName={fontClassName}
      />
    )
  }

  // ---- CASE 2: Local template (setting.json) ----
  const templateId = finalTemplateOrProjectId
  const moduleJson = await import(`@/templates/${templateId}/setting.json`)
  const templateJson: TemplateSettings = moduleJson.default

  if (!templateJson) {
    return (
      <div style={{ color: 'tomato', padding: 16 }}>
        Local template JSON not provided.
      </div>
    )
  }

  const targetSlug = slugPath || templateJson.pages?.[0]?.slug || 'home'

  const page = templateJson.pages?.find((p) => p.slug === targetSlug)

  if (!page) notFound()

  const elements = await createElement(
    templateId,
    templateJson.globalComponents,
    page.components,
    'preview',
  )

  return (
    <ClientView
      initialElements={elements}
      slug={targetSlug}
      id={finalTemplateOrProjectId}
    />
  )
}
