import { useAction,useMutation } from 'convex/react'
import { Bold, Italic, Underline, Code, List, ListOrdered, Undo, Redo, AlignLeft, AlignCenter, AlignRight, AlignJustify, Highlighter, Sparkles } from 'lucide-react'
import { useParams } from 'next/navigation'
import { api } from '@/convex/_generated/api'
import React from 'react'
import { chatSession } from '@/configs/AIModel'
import { toast } from 'sonner'
import {useUser} from '@clerk/nextjs'

function EditiorExtension({editor}) {
  const {fileId} = useParams()
  const searchAI = useAction(api.myAction.search)
  const saveNotes=useMutation(api.notes.AddNotes)
  const {user}=useUser();
  
  const onAiClick = async() => {
    toast("ChatWithDoc is getting your Answer...")
    const selectedText = editor.state.doc.textBetween(
      editor.state.selection.from,
      editor.state.selection.to,
      ' '
    )
    console.log("selectedText", selectedText)

    
      const result = await searchAI({
        query: selectedText,
        fileId: fileId
      })
      
      const UnformattedAns=JSON.parse(result);
      let AllUnformattedAns='';
      UnformattedAns&&UnformattedAns.forEach(item=>{
        AllUnformattedAns=AllUnformattedAns+item.pageContent
      });

      const PROMPT = `
      You are a document assistant. Answer the following question using ONLY the provided content from the document. If the content doesn't contain the answer, respond with: "I cannot find information about this in the document."
      
      Question: ${selectedText}
      
      Content: ${AllUnformattedAns}
      
      Instructions:
      1. Base your answer strictly on the provided content.
      2. If the answer is not present, respond with: "I cannot find information about this in the document."
      3. Do not assume or include any information not found in the content.
      4. Use HTML formatting in your response.
      5. Summarize clearly and concisely without omitting important keywords or concepts.
      6. If the user requests more detail than what is available in the content or asks for a summary of specific lines, you may include additional general knowledge as needed — but clearly mark such sections as "Extended Explanation" and ensure the summary is clear, well-structured, and easy to understand.
      7. If asked to summarize specific lines, do so neatly and in an easy-to-understand manner.
      `;
      const AiModelResult=await chatSession.sendMessage(PROMPT);
      console.log(AiModelResult.response.text());
      const FinalAns=AiModelResult.response.text().replace('```','').replace('html','').replace('```','')

      const AllText=editor.getHTML();
      editor.commands.setContent(AllText+'<p><strong>Answer:</strong>'+FinalAns+'</p>');
 
      saveNotes({
        notes:editor.getHTML(),
        fileId:fileId,
        createdBy:user?.primaryEmailAddress?.emailAddress
      })
 
    }
  
  return editor&&(
    <div className='p-5 '>
      <div className="control-group">
        <div className="button-group flex flex-wrap gap-2">
          {/* Headings */}
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={editor.isActive('heading', { level: 1 }) ? 'text-blue-500' : ''}
          >
            H1
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={editor.isActive('heading', { level: 2 }) ? 'text-blue-500' : ''}
          >
            H2
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={editor.isActive('heading', { level: 3 }) ? 'text-blue-500' : ''}
          >
            H3
          </button>

          {/* Text Formatting */}
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={editor.isActive('bold') ? 'text-blue-500' : ''}
          >
            <Bold/>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={editor.isActive('italic') ? 'text-blue-500' : ''}
          >
            <Italic/>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={editor.isActive('underline') ? 'text-blue-500' : ''}
          >
            <Underline/>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={editor.isActive('highlight') ? 'text-blue-500' : ''}
          >
            <Highlighter/>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleSubscript().run()}
            className={editor.isActive('subscript') ? 'text-blue-500' : ''}
          >
            <span className="text-sm">x₂</span>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleSuperscript().run()}
            className={editor.isActive('superscript') ? 'text-blue-500' : ''}
          >
            <span className="text-sm">x²</span>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={editor.isActive('codeBlock') ? 'text-blue-500' : ''}
          >
            <Code/>
          </button>

          {/* Lists */}
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive('bulletList') ? 'text-blue-500' : ''}
          >
            <List/>
          </button>
          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive('orderedList') ? 'text-blue-500' : ''}
          >
            <ListOrdered/>
          </button>

          {/* Undo/Redo */}
          <button
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            <Undo/>
          </button>
          <button
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            <Redo/>
          </button>

          {/* Text Alignment */}
          <button
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={editor.isActive({ textAlign: 'left' }) ? 'text-blue-500' : ''}
          >
            <AlignLeft/>
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={editor.isActive({ textAlign: 'center' }) ? 'text-blue-500' : ''}
          >
            <AlignCenter/>
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={editor.isActive({ textAlign: 'right' }) ? 'text-blue-500' : ''}
          >
            <AlignRight/>
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={editor.isActive({ textAlign: 'justify' }) ? 'text-blue-500' : ''}
          >
            <AlignJustify/>
          </button>

          {/* AI Search */}
          <button
            onClick={onAiClick}
            className="hover:text-blue-500"
          >
            <Sparkles/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditiorExtension
