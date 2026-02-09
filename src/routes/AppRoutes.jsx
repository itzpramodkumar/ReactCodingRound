import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Counter from '../component/Counter.jsx'
import ShowText from '../component/ShowText.jsx'
import Todo from '../component/Todo.jsx'
import ColorChange from '../component/ColorChange.jsx'
import ListRender from '../component/ListRender.jsx'
import TextChange from '../component/TextChange.jsx'
import ShowHide from '../component/ShowHide.jsx'
import LightDark from '../component/LightDark.jsx'
import ShowInputText from '../component/ShowInputText.jsx'
import DisableButton from '../component/DisableButton.jsx'
import ConditionalRendering from '../component/ConditionalRendering.jsx'
import Parent from '../component/Parent.jsx'
import Child2 from '../component/Child2.jsx'
import Parent2 from '../component/Parent2.jsx'
import Todo2 from '../component/Todo2.jsx'
import Filter from '../component/Filter.jsx'
import ApiFetch from '../component/ApiFetch.jsx'
import ApiAxios from '../component/ApiAxios.jsx'
import CardPractice from '../component/CardPractice.jsx'

const AppRoutes = () => {
  return (
    <div>

        <Routes>
            <Route path='/counter' element={<Counter/>}/>
            <Route path='/showText' element={<ShowText/>}/>
            <Route path='/todo' element={<Todo/>}/>
            <Route path='/colorchange' element={<ColorChange/>}/>
            <Route path='/list' element={<ListRender/>}/>
            <Route path='/text' element={<TextChange/>}/>
            <Route path='/showHide' element={<ShowHide/>}/>
            <Route path='/mode' element={<LightDark/>}/>
            <Route path='/text2' element={<ShowInputText/>}/>
            <Route path='/disableBtn' element={<DisableButton/>}/>
            <Route path='/rendring'element={<ConditionalRendering/>}/>
            <Route path='/props' element={<Parent/>}/>
            <Route path='/child2' element={<Child2/>}/>
            <Route path='/parent2' element={<Parent2/>}/>
            <Route path='/todo2' element={<Todo2/>}/>
            <Route path='/api' element={<ApiFetch/>}/>
            <Route path='/filter' element={<Filter/>}/>
            <Route path='/axios' element={<ApiAxios/>}/>
            <Route path='card' element={<CardPractice/>}/>
        </Routes>
      
    </div>
  )
}

export default AppRoutes;
