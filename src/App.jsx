import { Route, Routes } from 'react-router'
import './App.css'
import Userform from './pages/Userform'
import Pnf from './pages/Pnf'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import HistoryPage from './pages/HistoryPage'
import ViewDetails from './pages/ViewDetails'



function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/history' element={<HistoryPage/>}/>
      <Route path='/form' element={<Userform/>}/>
      <Route path='/*' element={<Pnf/>}/>
      <Route path='/view' element={<ViewDetails/>} />
    </Routes>
    <Footer/>   
    </>
  )
}

export default App
