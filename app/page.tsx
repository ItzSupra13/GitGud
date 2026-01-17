'use client'

import { Authenticated, Unauthenticated } from 'convex/react'
import { SignInButton, UserButton } from '@clerk/nextjs'
import { useQuery } from 'convex/react'
import { api } from '../convex/_generated/api'
import { useUser } from '@clerk/nextjs'

export default function Home() {
  const { user } = useUser();
  return (
    <>
      <Authenticated>
        <div className='mt-5 mb-5 flex gap-10 justify-center'>
          <UserButton />
          <div>
            Task for {user?.firstName}
          </div>
          <Content />
        </div>
      </Authenticated>
      <Unauthenticated>
        <SignInButton />
      </Unauthenticated>
    </>
  )
}

function Content() {
  const tasks = useQuery(api.tasks.get);
  return (<>
  <div>
    {tasks?.map(({ _id, text }) => <div key={_id}>{text}</div>)}
  </div>
  </>)
}