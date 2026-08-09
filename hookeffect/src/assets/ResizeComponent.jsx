import React, { useEffect, useState } from 'react'

function ResizeComponent(){
    const [windowWidth,setWidth] = useState(window.innerWidth);

    useEffect(()=>{
        const handleResize = ()=>setWindowWidth(window.innerWidth);
        console.log("eventlistner added");
        window.addEventListener('resize',handleResize);

        return ()=>{
            console.log("eventlistner removed");
            window.removeEventListener('resize',handleResize);
        };
    },[]);

    // it will run on Ist render
  return (
    <div>
      <h1>Window width:{windowWidth}</h1>
    </div>
  )
}

export default ResizeComponent
