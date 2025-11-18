'use client'
import {useParams} from 'next/navigation'
import React,{useEffect} from 'react'
import WorkspaceHeader from '../_components/WorkspaceHeader';
import PdfViewer from '../_components/PdfViewer';
import { useQueries, useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import TextEditior from '../_components/TextEditior';


function Workspace() {
    const {fileId}=useParams();
    const fileInfo=useQuery(api.fileStorage.GetFileRecord,{
        fileId:fileId
    })

    useEffect(()=>{
        console.log('File ID:', fileId);
        console.log('File Info:', fileInfo);
    },[fileInfo, fileId])

    const handleDownload = () => {
        const editor = document.querySelector('.ProseMirror');
        if (editor) {
            const content = editor.innerHTML;
            const blob = new Blob([content], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileInfo?.fileName || 'untitled-document.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    }
    
  return (
    <div>
      <WorkspaceHeader fileName={fileInfo?.fileName} onDownload={handleDownload}/>

      <div className='grid grid-cols-2 gap-5'>
        <div>
            {/*Text Editor */}
            <TextEditior/>
        </div>
        <div>
            {/*pdf Viewer*/}
            <PdfViewer fileUrl={fileInfo?.fileUrl}/>
        </div>
      </div>
    </div>
  )
}

export default Workspace
