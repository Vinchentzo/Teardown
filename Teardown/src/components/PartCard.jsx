import { Box, Heading, Text, VStack, HStack, Divider} from '@chakra-ui/react'

export default function PartCard({ part }) {
    return (
        <Box bg="white" borderRadius="xl" boxShadow="lg" p={5} className="hover:shadow-xl transition-shadow">
            <VStack align="stretch" spacing={3}>
                <Heading size="sm">{part.type}</Heading>

                <Text fontWeight="semibold" className="text-gray-700">
                    {part.name}
                </Text>

                <Divider />

                <VStack align="stretch" spacing={2}>
                    {part.vendors.map((v, index) => (
                        <HStack key={index} justify="space-between" className="bg-gray-50 rounded-md px-3 py-2">
                            <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium hover:underline">
                                {v.site}
                            </a>

                            <Text fontWeight="bold"> {v.price} </Text>
                        </HStack>
                    ))}
                </VStack>
            </VStack>
        </Box>
    )
}
