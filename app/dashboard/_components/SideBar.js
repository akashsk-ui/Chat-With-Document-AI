'use client'
import { Button } from '@/components/ui/button'
import { Progress } from "@/components/ui/progress"
import { Layout, Shield } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import UploadPdfDialog from './UploadPdfDialog'
import { useUser } from '@clerk/nextjs'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function SideBar() {
  const {user}=useUser();
  const path=usePathname();
  const GetUserInfo=useQuery(api.user.GetUserInfo,
    {userEmail:user?.primaryEmailAddress?.emailAddress

    });
    console.log(GetUserInfo)
  
    const fileList=useQuery(api.fileStorage.GetUserFiles,
      {userEmail:user?.primaryEmailAddress?.emailAddress
  
      });
  return (
    <div className='shadow-md h-screen p-5 md:p-6 bg-gradient-to-b from-indigo-700 via-indigo-800 to-slate-900 text-white'>
      <Image src={'/logo.png'} alt='logo' width={150} height={100}/>
      
      <div className='mt-8'>
        <UploadPdfDialog isMaxFile={(fileList?.length>=5&&!GetUserInfo?.upgrade)?true:false}>
           <Button className='w-full text-sm bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600'>+ Upload PDF</Button>
        </UploadPdfDialog>
       <Link href={'/dashboard'}>
        <div className={`flex gap-2 items-center p-3 mt-4 rounded-lg cursor-pointer transition-colors
        hover:bg-white/10 ${path=='/dashboard'&&'bg-white/15 ring-1 ring-white/20'}`}>
            <Layout className='text-white'/>
            <h2 className='text-white'>WorkSpace</h2>
        </div>
        </Link>
        <Link href={'/dashboard/upgrade'}>
         <div className={`flex gap-2 items-center p-3 mt-1 rounded-lg cursor-pointer transition-colors
        hover:bg-white/10 ${path=='/dashboard/upgrade'&&'bg-white/15 ring-1 ring-white/20'}`}>
            <Shield className='text-white'/>
            <h2 className='text-white'>Upgrade</h2>
        </div>
        </Link>
      </div>
      {!GetUserInfo?.upgrade&&<div className='absolute bottom-6 md:bottom-8 w-[82%]'>
        <Progress value={(fileList?.length/5)*100}/>
        <p className='text-sm mt-1 text-white'>{fileList?.length} out of five pdf uploaded</p>

        <p className='text-xs text-indigo-200 mt-2'>Upgrade to Upload more PDF</p>

      </div>}
    </div>
  )
}

export default SideBar
