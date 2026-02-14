import React from 'react'
import { NoAccountPrompt } from '../components/NoAccountPrompt'

type Props = {}

const page = (props: Props) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
        <NoAccountPrompt />
    </div>
  )
}

export default page