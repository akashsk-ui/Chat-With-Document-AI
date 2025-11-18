'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAction, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Loader2Icon } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs';
import axios from 'axios';

function UploadPdfDialog({ children, isMaxFile }) {
  const generateUploadUrl = useMutation(api.fileStorage.generateUploadUrl);
  const addFileEntry = useMutation(api.fileStorage.AddFileEntryToDb);
  const getFileUrl = useMutation(api.fileStorage.getFileUrl);
  const embeddDocument = useAction(api.myAction.ingest);
  const { user } = useUser();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [open, setOpen] = useState(false);

  const onFileSelect = (event) => {
    setFile(event.target.files[0]);
  };

  const onUpload = async () => {
    if (!file || !fileName.trim()) {
      alert('Please select a PDF and enter a file name.');
      return;
    }

    setLoading(true);
    try {
      // Step 1: Generate upload URL
      const postUrl = await generateUploadUrl();
      console.log('Generated upload URL');

      // Step 2: Upload file to storage
      const result = await fetch(postUrl, {
        method: 'POST',
        headers: { 'Content-Type': file?.type },
        body: file,
      });

      if (!result.ok) {
        throw new Error(`File upload failed with status: ${result.status}`);
      }

      const { storageId } = await result.json();
      console.log('File uploaded successfully, storageId:', storageId);
      const fileId = uuidv4();
      const fileUrl = await getFileUrl({ storageId: storageId });
      // Step 3: Add file entry to database
      const resp = await addFileEntry({
        fileId: fileId,
        storageId: storageId,
        fileName: fileName.trim() || 'Untitled File',
        fileUrl: fileUrl,
        createdBy: user?.primaryEmailAddress?.emailAddress,
      });

      alert('File uploaded successfully!');

      //API Call to fetch PDF Process Data
      const ApiResp = await axios.get('/api/pdf-loader?pdfUrl=' + fileUrl);
      console.log(ApiResp.data.result);
      embeddDocument({
        splitText: ApiResp.data.result,
        fileId: fileId
      });

    } catch (error) {
      console.error('Upload failed:', error);
      alert(`Upload failed: ${error.message}`);
    } finally {
      setLoading(false);
      setOpen(false);
      setFile(null);
      setFileName('');
    }
  };

  const handleClose = () => {
    setOpen(false);
    setFile(null);
    setFileName('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)} disabled={isMaxFile} className="w-full">+upload PDF File</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload PDF File</DialogTitle>
          <DialogDescription asChild>
            <div className="">
              <h2 className="mt-5">Select a file to upload</h2>
              <div className="gap-2 p-3 rounded-md border">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={onFileSelect}
                />
              </div>
              <div className="mt-2">
                <label>File Name *</label>
                <Input
                  placeholder="File Name"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                />
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-end">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={onUpload} disabled={loading}>
            {loading ? <Loader2Icon className="animate-spin" /> : 'Upload'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default UploadPdfDialog;
