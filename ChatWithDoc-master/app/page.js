"use client"
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api"
import { UserButton, useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  const { user } = useUser();
  const createUser = useMutation(api.user.createUser);

  useEffect(() => {
    console.log('useEffect triggered, user:', user);
    if (user) {
      console.log('User object from Clerk:', {
        email: user?.primaryEmailAddress?.emailAddress,
        name: user?.fullName,
        imageUrl: user?.imageUrl
      });
      CheckUser();
    }
  }, [user])

  const CheckUser = async () => {
    try {
      console.log('CheckUser function called');
      
      if (!user?.primaryEmailAddress?.emailAddress) {
        console.log('No user email available');
        return;
      }
      
      const userData = {
        email: user?.primaryEmailAddress?.emailAddress,
        imageUrl: user?.imageUrl,
        userName: user?.fullName
      };
      
      console.log('Attempting to create user with data:', userData);

      const result = await createUser(userData);
      
      console.log('Create user result:', result);
      
      if (result) {
        console.log('User created/retrieved successfully:', result);
      } else {
        console.error('Failed to create/retrieve user');
      }
    } catch (error) {
      console.error('Error creating user:', error);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/75 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-blue-600">ChatWithDoc</h1>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className={buttonVariants({
                  size: 'sm',
                  className: 'rounded-md',
                })}
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-16">
        <div className="relative isolate">
          {/* Background gradient */}
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
            <div
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>

          {/* Hero Content */}
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="text-center">
              <div className="mx-auto mb-4 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white px-7 py-2 shadow-md backdrop-blur transition-all hover:border-gray-300 hover:bg-white/50">
                <p className="text-sm font-semibold text-gray-700">
                  ChatWithDoc is now Online!
                </p>
              </div>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Chat with your
                <span className="text-blue-600"> documents </span>
                in seconds
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                ChatWithDoc allows you to have conversations with any
                PDF document. Simply upload your file and start
                asking questions right away.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/dashboard"
                  className={buttonVariants({
                    size: 'lg',
                    className: 'rounded-md',
                  })}
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Preview */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mt-16 flow-root sm:mt-24">
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              <Image
                src="/dashboard-preview.jpeg"
                alt="Product preview"
                width={1000}
                height={800}
                quality={100}
                className="rounded-md bg-white p-2 sm:p-8 md:p-20 shadow-2xl ring-1 ring-gray-900/10"
              />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Start chatting in minutes
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Chatting to your PDF files has never been easier than with ChatWithDoc.
            </p>
          </div>

          {/* Steps */}
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <span className="text-white font-semibold">1</span>
                  </div>
                  Sign up for an account
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">Either starting out with a free plan or choose our{' '}
                    <Link href="/pricing" className="text-blue-600 hover:text-blue-500">
                      pro plan
                    </Link>.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <span className="text-white font-semibold">2</span>
                  </div>
                  Upload your PDF file
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">We'll process your file and make it ready for you to chat with.</p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <span className="text-white font-semibold">3</span>
                  </div>
                  Start asking questions
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">It's really easy to ask questions and get answers. Try ChatWithDoc today!</p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}
