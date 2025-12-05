export type JsonPrimitive = string | number | boolean | null
export type JsonValue = JsonPrimitive | JsonValue[] | JsonObject
export interface JsonObject {
  [key: string]: JsonValue
}

export interface TemplateSettings {
  templateId: string
  theme?: { background?: string; font?: string }
  globalComponents: TemplateComponent[]
  pages: TemplatePage[]
}

export interface TemplateComponent {
  id: string
  name: string
  style?: JsonObject
  props?: JsonObject
}

export interface TemplatePage {
  id: string
  name: string
  slug: string
  title?: string
  seo?: { title?: string; description?: string }
  components: TemplateComponent[]
  props?: JsonObject
}

export interface ValueProp {
  title?: string
  value: string
  style: object
  path?: string
  alt?: string
  type?: string
  library?: string
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type ApiOptions<TBody = unknown> = {
  method?: HttpMethod
  path: string
  query?: Record<string, string | number | boolean | undefined>
  body?: TBody
  headers?: Record<string, string>
  fetchInit?: RequestInit
}

export type ApiError = {
  status: number
  message: string
  details?: unknown
}

export type Json = JsonPrimitive | Json[] | { [key: string]: Json }

export type ISODateString = string
export type UUID = string

export interface StyledValue<T extends Json = Json> {
  value?: T
  style?: JsonObject
}

export interface ImageProp {
  value: string
  alt?: string
  keyword?: string
  style?: JsonObject
}

export interface PageBlock {
  id?: UUID
  name: string
  props: JsonObject
  display_order: number
  created_at?: ISODateString
  updated_at?: ISODateString
  page_id?: UUID
}

export interface Page {
  id?: UUID
  name: string
  description?: string
  slug: string
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
  status: 'draft' | 'publish' | string
  created_at?: ISODateString
  updated_at?: ISODateString
  project_id?: UUID
  page_blocks: PageBlock[]
}

export interface GlobalBlock {
  id?: UUID
  name: string
  props: JsonObject
  created_by?: UUID | null
  created_at?: ISODateString
  updated_at?: ISODateString
  project_id?: UUID
}

export interface Project {
  id?: UUID
  security_code?: string
  font_style?: string
  name: string
  description?: string
  domain?: string | null
  custom_domain?: string | null
  status?: string
  embed_scripts_head?: string | null
  embed_scripts_bodystart?: string | null
  embed_scripts_bodyend?: string | null
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
  thread_id?: string
  template_id?: string
  font_family?: string | null
  colors?: Json | null
  created_at?: ISODateString
  updated_at?: ISODateString
  category_id?: string
  user_id?: string | null
  pages: Page[]
  global_blocks: GlobalBlock[]
  theme?: string
}

export type StyleObject = React.CSSProperties

export interface ColorPalette {
  name: string
  colors: [string, string, string, string] // [primary, light, white/dark, accent]
  text: string // Main text color - simple and direct
  textColors: [string, string, string, string] // [text on primary, text on light, text on white/dark, text on accent]
  cardColors: [string, string] // [card background, card text] for proper contrast
  isDark: boolean
}
