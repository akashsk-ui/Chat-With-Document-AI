import Placeholder from '@tiptap/extension-placeholder'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import React, { useEffect } from 'react'
import EditiorExtension from './EditiorExtension'
import './editor.css'
import { useParams } from 'next/navigation'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'

function TextEditior() {
  const { fileId } = useParams();
  const savedNotes = useQuery(api.notes.GetNotes, { fileId });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        blockquote: {
          HTMLAttributes: {
            class: 'my-blockquote',
          },
        },
      }),
      Underline,
      Highlight.configure({
        multicolor: true,
      }),
      Subscript,
      Superscript,
      TextAlign.configure({
        types: ['heading', 'paragraph', 'blockquote'],
        alignments: ['left', 'center', 'right', 'justify'],
        defaultAlignment: 'left',
      }),
      Placeholder.configure({
        placeholder: 'start your quiery with ChatWithDoc...'
      })
    ],
    editorProps: {
      attributes: {
        class: 'focus:outline-none h-screen p-5 prose prose-sm max-w-none'
      }
    },
    immediatelyRender: false
  })

  useEffect(() => {
    if (editor && savedNotes) {
      editor.commands.setContent(savedNotes);
    }
  }, [editor, savedNotes]);

  return (
    <div>
      <EditiorExtension editor={editor}/>
      <div className='overflow-scroll h-[88vh]'>
        <EditorContent editor={editor}/>
      </div>
    </div>
  )
}

export default TextEditior
