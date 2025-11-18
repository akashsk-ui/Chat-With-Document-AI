'use client'
import React from 'react'
import { useUser } from '@clerk/nextjs'
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import Image from 'next/image';
import Link from 'next/link';
import { FileText, Plus, Upload } from 'lucide-react';
import { Button } from "@/components/ui/button";

function Dashboard() {
  const { user } = useUser();

  const fileList = useQuery(api.fileStorage.GetUserFiles, {
    userEmail: user?.primaryEmailAddress?.emailAddress
  });

  const userInfo = useQuery(api.user.GetUserInfo, {
    userEmail: user?.primaryEmailAddress?.emailAddress
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
        <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-6 md:py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">My Documents</h1>
              <p className="mt-1 text-sm text-indigo-100">
                Manage and access your PDF documents
              </p>
            </div>
            {/*<Button className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload PDF
            </Button>*/}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 py-6 md:py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-lg shadow p-6 border border-indigo-100 hover:border-indigo-200 transition-colors">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-indigo-100">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Documents</p>
                <p className="text-2xl font-semibold text-gray-900">{fileList?.length || 0}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border border-fuchsia-100 hover:border-fuchsia-200 transition-colors">
            {userInfo === undefined ? (
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-gray-100">
                  <FileText className="h-6 w-6 text-gray-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Checking plan...</p>
                  <p className="text-2xl font-semibold text-gray-900">&nbsp;</p>
                </div>
              </div>
            ) : userInfo?.upgrade ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-amber-100">
                    <FileText className="h-6 w-6 text-amber-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Plan Status</p>
                    <p className="text-2xl font-semibold text-gray-900">Premium User</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-fuchsia-100">
                    <FileText className="h-6 w-6 text-fuchsia-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Plan Status</p>
                    <p className="text-2xl font-semibold text-gray-900">Upgrade to Premium</p>
                  </div>
                </div>
                <Link href={'/dashboard/upgrade'}>
                  <Button className="ml-4 bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-600 hover:to-pink-600">Upgrade</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Documents Grid */}
        <div className="bg-white rounded-lg shadow border border-slate-100">
          <div className="p-5 md:p-6 border-b">
            <h2 className="text-lg font-medium text-gray-900">Your Documents</h2>
          </div>
          <div className="p-5 md:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {fileList?.length > 0 ? (
                fileList?.map((file, index) => (
                  <Link key={index} href={`/workspace/${file?.fileId}`}>
                    <div className="group relative bg-white rounded-lg border border-gray-200 p-6 hover:border-indigo-400 hover:shadow-lg transition-all duration-200">
                      <div className="flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-indigo-50 group-hover:bg-indigo-100 transition-colors">
                          <Image src="/pdf.png" alt="pdf" width={40} height={40} />
                        </div>
                        <h3 className="mt-4 text-sm font-medium text-gray-900 truncate w-full">
                          {file?.fileName}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          Click to open
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                // Loading skeleton
                Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="bg-indigo-50 rounded-lg h-[200px] animate-pulse" />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
