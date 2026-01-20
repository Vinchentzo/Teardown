import { useState } from 'react'
import { Box, Heading, Input, Spinner } from '@chakra-ui/react'
import useGetLaptops from '../hooks/useGetLaptops'
import LaptopCard from '../components/LaptopCard'

export default function Home() {
    const { data, isLoading, error } = useGetLaptops()
    const [openSeries, setOpenSeries] = useState(null)
    const [query, setQuery] = useState('')

    if (isLoading) return <Spinner size="xl" mt={10} />
    if (error) return <p>Error: {error.message}</p>

    return (
        <div className="p-6 flex justify-center">
            <Box w="50vw" maxW="1400px">
            <Heading as="h1" size="lg" className="mb-4">
                Laptop Series
            </Heading>

            <Input
                placeholder="Search by series or model"
                onChange={(e) => setQuery(e.target.value)}
                className="mb-4"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                {(
                    data?.series
                        ?.filter((s) => {
                            if (!query) return true
                            const q = query.toLowerCase()
                            if (s.name?.toLowerCase().includes(q)) return true
                            return s.models?.some((m) => m.name?.toLowerCase().includes(q))
                        })
                        .map((s) => (
                            <LaptopCard
                                key={s.id}
                                series={s}
                                isOpen={openSeries === s.id}
                                onToggle={() => setOpenSeries(openSeries === s.id ? null : s.id)}
                            />
                        ))
                )}
            </div>
            </Box>
        </div>
    )
}