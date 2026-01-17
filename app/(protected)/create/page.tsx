'use client'

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import Image from 'next/image';
import { useForm } from "react-hook-form";

type CreateFormValues = {
    projectName: string;
    githubRepoUrl: string;
    githubToken?: string;
};


export default function CreatePage() {
    const { register, handleSubmit, formState: { errors }, } = useForm<CreateFormValues>();
    const onSubmit = (data: CreateFormValues) => {
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <>
            <div className="flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">

                {/* Empty State */}
                <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                    <div className="relative w-full max-w-md aspect-video mb-8 flex items-center justify-center">
                        {/* Grid Background with Mask */}
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage: 'linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)',
                                backgroundSize: '40px 40px',
                                maskImage: 'radial-gradient(circle at center, black, transparent 100%)',
                                WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 80%)'
                            }}
                        />
                        {/* Icons */}
                        <div className="relative z-10 w-48 h-32">
                            {/* Notion-style Icon */}
                            <div className="absolute top-1/2 left-1/4 -translate-x-2/3 -translate-y-1/3 bg-white rounded-lg p-1.5 shadow-xl border border-zinc-800 rotate-[-10deg]">
                                <div className="h-13 w-13 flex items-center justify-center rounded bg-transparent">
                                    <Image
                                        src="/gitgud-logo.svg"
                                        alt="GitGud Icon"
                                        width={100}
                                        height={100}
                                        draggable={false}
                                    />
                                </div>
                            </div>

                            {/* Github Icon */}
                            <div className="absolute top-1/4 right-1/5 translate-x-1/3 -translate-y-1/2 bg-white rounded-lg p-2 shadow-xl border border-zinc-800 rotate-[12deg]">
                                <Image
                                    src="/github.png"
                                    alt="Github Icon"
                                    width={50}
                                    height={50}
                                    draggable={false}
                                    className="text-black"
                                />
                            </div>
                        </div>
                    </div>

                    <h2 className="text-2xl font-semibold text-foreground mb-1">Link your Github Repository</h2>
                    <p className="text-muted-foreground mb-8">Add knowledge base by entering the URL</p>

                    {/* <Button className="bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700">
                        <Plus className="mr-2 h-4 w-4" />
                        Add knowledge base
                    </Button> */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="w-full max-w-md"
                    >
                        <div className='mb-4'>
                        <Input
                            {...register("projectName", {
                                required: "Project name is required",
                                minLength: {
                                    value: 2,
                                    message: "Project name is too short",
                                }
                            })}
                            placeholder="Project name"
                            className="w-full rounded-lg border border-zinc-200 px-4 py-2 text-sm"
                        />
                        {errors.projectName && (
                            <p className="text-sm text-red-500 mb-3">
                                {errors.projectName.message}
                            </p>
                        )}
                        </div>
                        <div className='mb-4'>
                        <Input
                            {...register("githubRepoUrl", {
                                required: "Repository URL is required",
                                pattern: {
                                    value: /^https:\/\/github\.com\/.+\/.+$/,
                                    message: "Enter a valid GitHub repository URL",
                                },
                            })}
                            placeholder="GitHub repository URL"
                            className="w-full rounded-lg border border-zinc-200 px-4 py-2 text-sm"
                        />
                        {errors.githubRepoUrl && (
                            <p className="text-sm text-red-500 mb-3">
                                {errors.githubRepoUrl.message}
                            </p>
                        )}
                        </div>

                        <Input
                            {...register("githubToken")}
                            placeholder="GitHub token (optional)"
                            className="w-full rounded-lg border border-zinc-200 px-4 py-2 text-sm mb-4"
                        />

                        <Button
                            type="submit"
                            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add knowledge base
                        </Button>
                    </form>
                </div>
            </div>
        </>
    )
}