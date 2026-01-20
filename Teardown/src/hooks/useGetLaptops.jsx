import axios from 'axios'
import { useQuery } from '@tanstack/react-query'


export default function useGetLaptops() {
  const getLaptops = async () => {
    const res = await axios.get('/data/laptops.json')
    return res.data
  }

  const { data, isLoading, error } = useQuery({
    queryFn: getLaptops,
    queryKey: ['laptops']
  })

  return { data, isLoading, error }
}

