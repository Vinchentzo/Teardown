import { useParams, Link } from 'react-router-dom'
import { Box, Heading, Text, Spinner, Button, Image} from '@chakra-ui/react'

import useGetLaptops from '../hooks/useGetLaptops'
import PartCard from '../components/PartCard'

export default function Model() {
    const { id } = useParams()
    const { data, isLoading, error } = useGetLaptops()

    if (isLoading) return <Spinner size="xl" mt={10} />
    if (error) return <Text>Error loading model</Text>

    let foundModel = null
    let foundSeries = null

    data.series.forEach((series) => {
        const model = series.models.find((m) => m.id === id)
        if (model) {
            foundModel = model
            foundSeries = series
        }
    })

    if (!foundModel) {
        return (
            <Box p={6}>
                <Heading size="md">Model not found</Heading>
                <Button as={Link} to="/" mt={4} colorScheme="blue">
                    Go back
                </Button>
            </Box>
        )
    }

    return (
        <div className="p-6 flex justify-center">
            <Box w="70vw" maxW="1400px">
                <Box mb={6}>
                    <Text className="text-gray-500 text-sm">
                        {foundSeries.name}
                    </Text>

                    <Heading size="lg" className="mb-2">
                        {foundModel.name}
                    </Heading>

                    <Button as={Link} to="/" size="sm" variant="outline" colorScheme="blue">
                        Back to series
                    </Button>
                </Box>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {foundModel.parts.map((part, index) => (
                        <PartCard key={index} part={part} />
                    ))}
                </div>
            </Box>
        </div>
    )
}
