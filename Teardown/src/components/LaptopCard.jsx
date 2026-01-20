import { Box, VStack, HStack, Heading, Text, Collapse, Button, Image } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

export default function LaptopCard({ series, isOpen, onToggle }) {
    return (
        <Box borderRadius="md" boxShadow="md" overflow="hidden" bg="white">
            <VStack align="stretch">
                <Box h="200px" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
                    <Image src={`/imgs/${series?.image}`} alt={series.name} h="full" objectFit="contain" />
                </Box>

                <Box p={4}>
                    <HStack justify="space-between">
                        <Heading as="h3" size="md">
                            {series.name}
                        </Heading>
                        <Button colorScheme="blue" onClick={onToggle}>
                            {isOpen ? 'Hide models' : 'Show models'}
                        </Button>
                    </HStack>

                    <Collapse in={isOpen} animateOpacity unmountOnExit>
                        <Box mt={3}>
                            <Text fontWeight="semibold">Models:</Text>
                            <ul className="list-disc pl-6 mt-2">
                                {series.models.map((m) => (
                                    <li key={m.id} className="mb-1">
                                        <Link to={`/model/${m.id}`} className="text-blue-600 hover:underline">
                                            <Text as="span">{m.name}</Text>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Box>
                    </Collapse>
                </Box>
            </VStack>
        </Box>
    )
}
