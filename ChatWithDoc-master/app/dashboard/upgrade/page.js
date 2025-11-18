'use client'
import React, { useState } from 'react'
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useMutation, useQuery } from "convex/react";
import { useUser } from '@clerk/nextjs';
import { toast } from 'sonner';
import { api } from '@/convex/_generated/api';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

function UpgradePlans() {
    const router = useRouter();
    const [showAlreadyUpgradedDialog, setShowAlreadyUpgradedDialog] = useState(false);
    const userUpgradePlan = useMutation(api.user.userUpgradePlan);
    const { user } = useUser();
    
    // Get user info to check upgrade status
    const userInfo = useQuery(api.user.GetUserInfo, {
        userEmail: user?.primaryEmailAddress?.emailAddress
    });

    const onPaymentSuccess = async () => {
        try {
            if (!user?.primaryEmailAddress?.emailAddress) {
                toast.error('User email not found');
                return;
            }

            const result = await userUpgradePlan({
                userEmail: user.primaryEmailAddress.emailAddress
            });
            
            console.log('Upgrade result:', result);
            
            if (result === 'success') {
                toast.success('Plan upgraded successfully');
                // Redirect to dashboard after successful upgrade
                router.push('/dashboard');
            } else {
                toast.error(result || 'Failed to upgrade plan');
            }
        } catch (error) {
            console.error('Error upgrading plan:', error);
            toast.error('Failed to upgrade plan');
        }
    }

    // If user is already upgraded, show dialog instead of PayPal button
    if (userInfo?.upgrade) {
        return (
            <div>
                <h2 className='font-medium text-3xl'>plans</h2>
                <p className='text-sm mt-2'>Update your Plan to upload multiple pdf to take notes</p>
                <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center md:gap-6">
                        <div className="rounded-2xl border border-indigo-600 p-4 shadow-xs ring-1 ring-indigo-600 sm:px-6 lg:p-8">
                            <div className="text-center">
                                <h2 className="text-lg font-medium text-gray-900">
                                    Pro
                                    <span className="sr-only">Plan</span>
                                </h2>
                                <p className="mt-2 sm:mt-4">
                                    <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 20$ </strong>
                                    <span className="text-sm font-medium text-gray-700">/month</span>
                                </p>
                            </div>
                            <ul className="mt-6 space-y-2">
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Unlimited PDF Upload </span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Unlimited Notes Taking </span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Email support </span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Help center access </span>
                                </li>
                            </ul>
                            <div className="mt-6">
                                <Dialog open={showAlreadyUpgradedDialog} onOpenChange={setShowAlreadyUpgradedDialog}>
                                    <DialogTrigger asChild>
                                        <Button className="w-full">Upgrade to Pro</Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Already Upgraded</DialogTitle>
                                            <DialogDescription>
                                                You are already on the Pro plan. No need to upgrade again!
                                            </DialogDescription>
                                        </DialogHeader>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-4 shadow-xs sm:px-6 lg:p-8">
                            <div className="text-center">
                                <h2 className="text-lg font-medium text-gray-900">
                                    Starter
                                    <span className="sr-only">Plan</span>
                                </h2>
                                <p className="mt-2 sm:mt-4">
                                    <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 0$ </strong>
                                    <span className="text-sm font-medium text-gray-700">/month</span>
                                </p>
                            </div>
                            <ul className="mt-6 space-y-2">
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> 5 PDF Upload</span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Unlimited Notes Taking </span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Email support </span>
                                </li>
                                <li className="flex items-center gap-1">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-indigo-700 shadow-sm"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"> Help center access </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // If user is not upgraded, show normal upgrade page with PayPal
    return (
        <div>
            <h2 className='font-medium text-3xl'>plans</h2>
            <p className='text-sm mt-2'>Update your Plan to upload multiple pdf to take notes</p>
            <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center md:gap-6">
                    <div className="rounded-2xl border border-indigo-600 p-4 shadow-xs ring-1 ring-indigo-600 sm:px-6 lg:p-8">
                        <div className="text-center">
                            <h2 className="text-lg font-medium text-gray-900">
                                Pro
                                <span className="sr-only">Plan</span>
                            </h2>
                            <p className="mt-2 sm:mt-4">
                                <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 20$ </strong>
                                <span className="text-sm font-medium text-gray-700">/month</span>
                            </p>
                        </div>
                        <ul className="mt-6 space-y-2">
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Unlimited PDF Upload </span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Unlimited Notes Taking </span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Email support </span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Help center access </span>
                            </li>
                        </ul>
                        <div>
                            <PayPalButtons
                                onApprove={() => onPaymentSuccess()}
                                onCancel={() => console.log("Payment Canceled")}
                                createOrder={(data, actions) => {
                                    return actions.order.create({
                                        purchase_units: [
                                            {
                                                amount: {
                                                    value: 20,
                                                    currency_code: 'USD'
                                                },
                                            },
                                        ],
                                    });
                                }}
                            />
                        </div>
                    </div>
                    <div className="rounded-2xl border border-gray-200 p-4 shadow-xs sm:px-6 lg:p-8">
                        <div className="text-center">
                            <h2 className="text-lg font-medium text-gray-900">
                                Starter
                                <span className="sr-only">Plan</span>
                            </h2>
                            <p className="mt-2 sm:mt-4">
                                <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 0$ </strong>
                                <span className="text-sm font-medium text-gray-700">/month</span>
                            </p>
                        </div>
                        <ul className="mt-6 space-y-2">
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> 5 PDF Upload</span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Unlimited Notes Taking </span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Email support </span>
                            </li>
                            <li className="flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="size-5 text-indigo-700 shadow-sm"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span className="text-gray-700"> Help center access </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UpgradePlans;
