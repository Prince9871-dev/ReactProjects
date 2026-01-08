import {useEffect, useState} from "react"

function useCurrInfo(Currency){
    const[data,setData] = useState({})
    //useEffect
    //You use it inside functional components to run side effects (like fetching data, logging, timers, etc).
    useEffect(()=>{
        fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json')
        .then((res)=>res.json()) //when the data is converted to json we need to hold now
        .then((res)=>setData(res[Currency]))//Use useState when fetching data or tracking values over time.
    },[Currency])//when there is a change in dependency we call again)
    return data;
}

export default useCurrInfo;