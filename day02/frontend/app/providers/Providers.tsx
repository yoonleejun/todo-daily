"use client"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { ReactNode, useState } from 'react'
type Props = {
    children: ReactNode
}

const Providers = ({ children }: Props) => {

    const [queryClient] = useState(() => {
        return new QueryClient()
    })

    return (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
}

export default Providers