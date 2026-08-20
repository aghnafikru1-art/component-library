import { Node, mergeAttributes } from '@tiptap/core'

export interface ComponentEmbedOptions {
  inline: boolean
  HTMLAttributes: Record<string, unknown>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    componentEmbed: {
      insertComponentEmbed: (options: { src: string; title?: string; height?: number }) => ReturnType
    }
  }
}

export const ComponentEmbed = Node.create<ComponentEmbedOptions>({
  name: 'componentEmbed',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      inline: false,
      HTMLAttributes: {},
    }
  },

  addAttributes() {
    return {
      src: {
        default: null,
        parseHTML: (element) => element.getAttribute('src'),
        renderHTML: (attributes) => ({
          src: attributes.src,
        }),
      },
      title: {
        default: 'Embedded Component',
        parseHTML: (element) => element.getAttribute('title'),
        renderHTML: (attributes) => ({
          title: attributes.title,
        }),
      },
      height: {
        default: 500,
        parseHTML: (element) => parseInt(element.getAttribute('data-height') || '500'),
        renderHTML: (attributes) => ({
          'data-height': attributes.height,
        }),
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-component-embed]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    const { src, title, height } = HTMLAttributes
    return [
      'div',
      mergeAttributes(this.options.HTMLAttributes, {
        'data-component-embed': '',
        class: 'component-embed-wrapper',
      }),
      [
        'iframe',
        mergeAttributes({
          src,
          title: title || 'Embedded Component',
          width: '100%',
          height: String(height || 500),
          frameborder: '0',
          style: 'border:0; display:block; width:100%; border-radius: 12px;',
          allow: 'clipboard-write',
        }),
      ],
      [
        'div',
        {
          class: 'component-embed-url',
          style: 'font-size:12px; color:#999; margin-top:4px; font-family:monospace;',
        },
        src || '',
      ],
    ]
  },

  addCommands() {
    return {
      insertComponentEmbed:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },
})
