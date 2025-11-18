'use client'
import React, { useEffect } from 'react'
import SideBar from './_components/SideBar'
import Header from './_components/Header'
import { useUser } from '@clerk/nextjs'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'

function DashboardLayout({children}) {
  const { user } = useUser();
  const createUser = useMutation(api.user.createUser);

  useEffect(() => {
    const createUserInConvex = async () => {
      try {
        if (!user?.primaryEmailAddress?.emailAddress) {
          console.log('No user email available');
          return;
        }

        console.log('Creating user in Convex:', {
          email: user.primaryEmailAddress.emailAddress,
          userName: user.fullName,
          imageUrl: user.imageUrl
        });

        const result = await createUser({
          email: user.primaryEmailAddress.emailAddress,
          userName: user.fullName,
          imageUrl: user.imageUrl
        });

        console.log('User creation result:', result);
      } catch (error) {
        console.error('Error creating user:', error);
      }
    };

    if (user) {
      createUserInConvex();
    }
  }, [user, createUser]);

  return (
    <div>
        <div className='md:w-56 h-screen fixed'>
            <SideBar/>
        </div>
      <div className='md:ml-56'>
        <Header/>
        <div className='p-6 md:p-8 lg:p-10'>
        {children}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
