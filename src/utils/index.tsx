import { ColorPalette, GlobalBlock, PageBlock, TemplateComponent } from './type'

export default function isValidUUID(uuid: string) {
  const regex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return regex.test(uuid)
}

type LoadedComponent = React.ComponentType<Record<string, unknown>>

export async function loadComponent(
  templateId: string,
  name: string,
): Promise<LoadedComponent> {
  try {
    const mod = await import(`@/templates/${templateId}/components/${name}`)
    return (mod.default ?? mod) as LoadedComponent
  } catch (error) {
    console.error('loadComponent error:', error)
    throw new Error(
      `Failed to load component '${name}' for template '${templateId}'`,
    )
  }
}

type Primitive = string | number | boolean | null | undefined
export type JSONish = Primitive | { [k: string]: JSONish } | JSONish[]

export type Normalized<T> = T extends { value: infer V }
  ? V extends object
    ? { [K in keyof T]: Normalized<T[K]> }
    : V
  : T extends (infer U)[]
    ? Array<Normalized<U>>
    : T extends object
      ? { [K in keyof T]: Normalized<T[K]> }
      : T

export async function createElement(
  templateId: string,
  globalBlocks: GlobalBlock[] | TemplateComponent[],
  pageBlocks: PageBlock[] | TemplateComponent[],
  renderAction: string,
  theme?: ColorPalette | undefined,
): Promise<React.ReactNode[]> {
  const elements: React.ReactNode[] = []

  // header
  const header = globalBlocks?.find((b) => b.name === 'header')
  if (header) {
    const Header = await loadComponent(templateId, header.name)
    elements.push(
      <Header
        key='global-header'
        {...{ ...header.props, theme }}
        renderAction={renderAction}
      />,
    )
  }

  // page blocks
  for (const block of pageBlocks ?? []) {
    try {
      const Comp = await loadComponent(templateId, block.name)
      elements.push(
        <Comp
          key={block.id ?? block.name}
          {...{ ...block.props, theme }}
          renderAction={renderAction}
        />,
      )
    } catch (e) {
      elements.push(
        <div
          key={`err-${block.name}`}
          style={{ padding: 12, border: '1px dashed #ddd' }}
        >
          <strong>Failed to load:</strong> {block.name}
          <pre style={{ fontSize: 11 }}>{String(e)}</pre>
        </div>,
      )
    }
  }

  // footer
  const footer = globalBlocks?.find((b) => b.name === 'footer')
  if (footer) {
    const Footer = await loadComponent(templateId, footer.name)
    elements.push(
      <Footer
        key='global-footer'
        {...{ ...footer.props, theme }}
        renderAction={renderAction}
      />,
    )
  }

  return elements
}

export const COLOR_PALETTES: ColorPalette[] = [
  // Light themes
  {
    name: 'Pink Theme',
    colors: ['#E6649C', '#FCF3F9', '#FFFFFF', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Ocean Blue',
    colors: ['#3B82F6', '#EFF6FF', '#F8FAFC', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Emerald Green',
    colors: ['#10B981', '#ECFDF5', '#F9FAFB', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Purple Elegance',
    colors: ['#8B5CF6', '#F3E8FF', '#FEFEFE', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Sunset Orange',
    colors: ['#F59E0B', '#FEF3C7', '#FFFBEB', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Rose Gold',
    colors: ['#EC4899', '#FCE7F3', '#FDF2F8', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Teal Fresh',
    colors: ['#14B8A6', '#F0FDFA', '#F7FFFE', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Indigo Professional',
    colors: ['#6366F1', '#EEF2FF', '#F8FAFC', '#1e293b'],
    text: '#1e293b', // Dark text for light theme
    textColors: ['#FFFFFF', '#1e293b', '#1e293b', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1e293b'], // White cards with dark text
    isDark: false,
  },
  // Dark themes
  {
    name: 'Pink Dark',
    colors: ['#E6649C', '#2D1B2E', '#1a1a1a', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#1a1a1a'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Ocean Blue Dark',
    colors: ['#3B82F6', '#1E293B', '#0F172A', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#0F172A'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Emerald Green Dark',
    colors: ['#10B981', '#1F2937', '#111827', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#111827'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Purple Dark',
    colors: ['#8B5CF6', '#2D1B69', '#1a1a2e', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#1a1a2e'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Sunset Orange Dark',
    colors: ['#F59E0B', '#3D2914', '#2D1B0A', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#2D1B0A'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Rose Gold Dark',
    colors: ['#EC4899', '#3D1A2E', '#2D1420', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#2D1420'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Teal Fresh Dark',
    colors: ['#14B8A6', '#1F3A37', '#0F2A27', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#0F2A27'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  {
    name: 'Indigo Dark',
    colors: ['#6366F1', '#2D2F69', '#1E1F3A', '#F8F9FA'],
    text: '#F8F9FA', // Light text for dark theme
    textColors: ['#FFFFFF', '#F8F9FA', '#F8F9FA', '#1E1F3A'],
    cardColors: ['#374151', '#F8F9FA'], // Dark gray cards with light text
    isDark: true,
  },
  // Additional unique themes
  {
    name: 'Coral Sunset',
    colors: ['#FF6B6B', '#FFF5F5', '#FFFFFF', '#2D3748'],
    text: '#2D3748', // Dark text for light theme
    textColors: ['#FFFFFF', '#2D3748', '#2D3748', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#2D3748'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Mint Fresh',
    colors: ['#4ECDC4', '#F0FFFE', '#FAFFFE', '#2D3748'],
    text: '#2D3748', // Dark text for light theme
    textColors: ['#FFFFFF', '#2D3748', '#2D3748', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#2D3748'], // White cards with dark text
    isDark: false,
  },
  {
    name: 'Midnight Blue',
    colors: ['#4564E2', '#0D1B2A', '#0A1628', '#F1F5F9'],
    text: '#F1F5F9', // Light text for dark theme
    textColors: ['#FFFFFF', '#F1F5F9', '#F1F5F9', '#0A1628'],
    cardColors: ['#1E293B', '#F1F5F9'], // Dark blue cards with light text
    isDark: true,
  },
  {
    name: 'Forest Green',
    colors: ['#2ECC71', '#0F2419', '#0A1F14', '#F0FDF4'],
    text: '#F0FDF4', // Light text for dark theme
    textColors: ['#FFFFFF', '#F0FDF4', '#F0FDF4', '#0A1F14'],
    cardColors: ['#1F2937', '#F0FDF4'], // Dark green cards with light text
    isDark: true,
  },
  {
    name: 'Lime Green Dark',
    colors: ['#9EF01A', '#000000', '#000000', '#FFFFFF'],
    text: '#FFFFFF', // Light text for dark theme
    textColors: ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#0f1f05'], // Keep white for general text
    cardColors: ['#1F2937', '#FFFFFF'], // Dark cards with white text
    isDark: true,
  },
]
