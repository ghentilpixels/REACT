import React, {Component} from 'react'
import Image from './Image'
import Title from './Title'
import Description from './Description'

 class SimpleCard extends Component{
render(){
    return(
    <div className='flex mt-40 w-170 shadow-2xl bg-black ml-100 rounded-lg'>
        <div>
            <Image />
        </div>
        <div className='w-full'>
             <Title text="This is a Camera" />
            <Description text="This is a cinematic camera used for both indoor and outdoor filming and can be used for interviews and documentary works."/>
       
        </div>
        
    </div>
    )
}
}
export default SimpleCard
 

