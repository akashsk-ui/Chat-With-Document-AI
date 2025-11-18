import { UserButton } from '@clerk/nextjs';
import React from 'react'
import Image from 'next/image'; 
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Download, Star, MessageSquare, FileText } from 'lucide-react';
import Link from 'next/link';

function WorkspaceHeader({ fileName, onDownload }) {
  return (
    <div className="bg-white border-b">
      <div className="max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left section */}
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="flex-shrink-0">
              <Image src="/logo.png" alt="logo" width={120} height={60} className="h-12 w-auto" />
            </Link>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-gray-900 truncate max-w-[200px] sm:max-w-[300px] md:max-w-[400px]">
                {fileName || 'Untitled Document'}
              </h1>
              <button className="p-1 hover:bg-gray-100 rounded-full">
                <Star className="h-4 w-4 text-gray-400 hover:text-yellow-400" />
              </button>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={onDownload}
            >
              <Download className="h-4 w-4" />
              Save
            </Button>

            <UserButton afterSignOutUrl="/" />
          </div>
        </div>

        {/* Section Labels */}
        <div className="flex justify-between px-4 py-2 bg-gray-50 border-t">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MessageSquare className="h-4 w-4" />
            <span>Chat Section</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FileText className="h-4 w-4" />
            <span>PDF Viewer</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkspaceHeader
