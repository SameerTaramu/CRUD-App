import React from 'react'
import Record from './components/Record'
import { Provider } from 'react-redux'
import { store } from './app/store'
import { Toaster } from 'react-hot-toast' 
function App () {
    return (
<Provider store={store}>
   <Toaster position='top-right' reverseOrder={false} />
<Record />
</Provider>
    )
}
export default App