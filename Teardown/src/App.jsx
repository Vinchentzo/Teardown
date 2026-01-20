import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ChakraProvider } from '@chakra-ui/react'


import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Model from './pages/Model.jsx'
import NoPage from './pages/NoPage.jsx'


function App() {
  const queryClient = new QueryClient()


  return (
    <div className="min-h-screen flex flex-col">
      <QueryClientProvider client={queryClient}>
        <ChakraProvider>
          <BrowserRouter>
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route index element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/model/:id" element={<Model />} />
                <Route path="*" element={<NoPage />} />
              </Routes>
            </main>
            <Footer />
          </BrowserRouter>
        </ChakraProvider>
      </QueryClientProvider>
    </div>
  )
}

export default App
