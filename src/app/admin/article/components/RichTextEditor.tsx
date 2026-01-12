import { useEditor, EditorContent, BubbleMenu, FloatingMenu } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import Youtube from '@tiptap/extension-youtube';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import History from '@tiptap/extension-history';
import { common, createLowlight } from 'lowlight';
import React, { useCallback, useEffect } from 'react';
import {
  Bold,
  Italic,
  Strikethrough,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Image as ImageIcon,
  MessageSquareQuote,
  Minus,
  Youtube as YoutubeIcon,
  Undo,
  Redo,
  Palette
} from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  onImageUpload?: (file: File) => Promise<string>;
}

const lowlight = createLowlight(common);

const RichTextEditor: React.FC<RichTextEditorProps> = ({ content, onChange, onImageUpload }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        history: false,
      }),
      History.configure({
        depth: 100,
      }),
      Underline,
      TextStyle,
      Color,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary underline cursor-pointer',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto shadow-md my-4',
        },
      }),
      Youtube.configure({
        controls: false,
        HTMLAttributes: {
          class: 'w-full aspect-video rounded-lg shadow-md my-4',
        }
      }),
      Placeholder.configure({
        placeholder: 'Tell your story...',
        emptyEditorClass: 'is-editor-empty',
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class: 'bg-muted p-4 rounded-lg font-mono text-sm my-4',
        },
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: 'prose dark:prose-invert max-w-none focus:outline-none min-h-[500px] outline-none',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Sync content updates from parent if needed (e.g. initial load)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  const handleImageUpload = useCallback(
    async (file: File) => {
      if (!onImageUpload) return;
      try {
        const url = await onImageUpload(file);
        editor?.chain().focus().setImage({ src: url }).run();
      } catch (error) {
        console.error('Failed to upload image:', error);
      }
    },
    [editor, onImageUpload]
  );

  const addImage = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      if (input.files?.length) {
        const file = input.files[0];
        await handleImageUpload(file);
      }
    };
    input.click();
  }, [handleImageUpload]);

  const addYoutube = useCallback(() => {
    const url = prompt('Enter YouTube URL');

    if (url) {
      editor?.commands.setYoutubeVideo({
        src: url,
        width: 640,
        height: 480,
      });
    }
  }, [editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    if (url === null) {
      return;
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // Fix: Ensure absolute URL
    let finalUrl = url;
    if (!/^https?:\/\//i.test(url)) {
      finalUrl = `https://${url}`;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: finalUrl }).run();
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="relative border border-border rounded-xl bg-card min-h-[600px] p-8 md:p-12 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-300">
      <style jsx global>{`
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: var(--muted-foreground);
          pointer-events: none;
          height: 0;
        }
        .ProseMirror p {
            min-height: 1.5em; /* approximate line height to ensure empty lines are visible */
        }
        .is-active {
            background-color: var(--primary);
            color: var(--primary-foreground);
        }
        /* Hide scrollbar for menu but keep functionality */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>

      {/* Top Actions Bar (Undo/Redo) */}
      <div className="absolute top-4 right-4 flex gap-2 z-10 opacity-20 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="p-1.5 rounded-full hover:bg-muted transition-colors disabled:opacity-50"
          title="Undo"
        >
          <Undo size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="p-1.5 rounded-full hover:bg-muted transition-colors disabled:opacity-50"
          title="Redo"
        >
          <Redo size={16} />
        </button>
      </div>

      {/* Bubble Menu - Appears on Selection */}
      <BubbleMenu
        editor={editor}
        tippyOptions={{ duration: 100 }}
        className="flex items-center gap-1 bg-popover text-popover-foreground shadow-xl border border-border rounded-full p-1.5 px-3 backdrop-blur-sm overflow-x-auto max-w-[90vw] no-scrollbar"
      >
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('bold') ? 'is-active' : ''}`}
          title="Bold"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('italic') ? 'is-active' : ''}`}
          title="Italic"
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('strike') ? 'is-active' : ''}`}
          title="Strike"
        >
          <Strikethrough size={16} />
        </button>
        <div className="w-px h-4 bg-border mx-1" />

        {/* Colors */}
        <input
          type="color"
          onInput={event => editor.chain().focus().setColor((event.target as HTMLInputElement).value).run()}
          value={editor.getAttributes('textStyle').color || '#000000'}
          className="w-8 h-8 rounded-full cursor-pointer border-none bg-transparent"
          title="Text Color"
        />

        <div className="w-px h-4 bg-border mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}`}
          title="H1"
        >
          <Heading1 size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}`}
          title="H2"
        >
          <Heading2 size={16} />
        </button>

        <div className="w-px h-4 bg-border mx-1" />

        <button
          type="button"
          onClick={setLink}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive('link') ? 'is-active' : ''}`}
          title="Link"
        >
          <LinkIcon size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}`}
          title="Align Left"
        >
          <AlignLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}`}
          title="Align Center"
        >
          <AlignCenter size={16} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`p-2 rounded-full hover:bg-muted transition-colors ${editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}`}
          title="Align Right"
        >
          <AlignRight size={16} />
        </button>
      </BubbleMenu>

      {/* Floating Menu - Appears on Empty Line */}
      <FloatingMenu
        editor={editor}
        tippyOptions={{ duration: 100 }}
        className="flex items-center gap-1 bg-popover text-popover-foreground shadow-xl border border-border rounded-lg p-1 px-2 backdrop-blur-sm -ml-8"
      >
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded-md hover:bg-muted transition-colors ${editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}`}
          title="Big Heading"
        >
          <Heading1 size={18} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-md hover:bg-muted transition-colors ${editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}`}
          title="Sub Heading"
        >
          <Heading2 size={18} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded-md hover:bg-muted transition-colors ${editor.isActive('bulletList') ? 'is-active' : ''}`}
          title="Bullet List"
        >
          <List size={18} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded-md hover:bg-muted transition-colors ${editor.isActive('orderedList') ? 'is-active' : ''}`}
          title="Ordered List"
        >
          <ListOrdered size={18} />
        </button>
        <button
          type="button"
          onClick={addImage}
          className="p-2 rounded-md hover:bg-muted transition-colors"
          title="Add Image"
        >
          <ImageIcon size={18} />
        </button>
        <button
          type="button"
          onClick={addYoutube}
          className="p-2 rounded-md hover:bg-muted transition-colors"
          title="Add Youtube Video"
        >
          <YoutubeIcon size={18} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded-md hover:bg-muted transition-colors ${editor.isActive('blockquote') ? 'is-active' : ''}`}
          title="Quote"
        >
          <MessageSquareQuote size={18} />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="p-2 rounded-md hover:bg-muted transition-colors"
          title="Divider"
        >
          <Minus size={18} />
        </button>
      </FloatingMenu>

      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;