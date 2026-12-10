import { useState } from "react"
import logo from "./assets/exchange.gif"
import { useEffect } from "react"
import axios from "axios"

const App = () => {
  const [amount,setAmount] = useState(1)
  const [fromCurrency,setFromCurrency] = useState("USD")
  const [toCurrency,setToCurrency] = useState("INR")
  const [exchangeRates,setExchangeRates] = useState({})
  const [convertedAmt,setConvertedAmt] = useState(null)

  const handleChange = (e) => {
    const {name,value} = e.target;

    switch (name) {
      case 'amount':
        setAmount(value)
        break;
      case 'fromCurrency':
      setFromCurrency(value)
      break;
      case 'toCurrency':
        setToCurrency(value)
        break;
    }
  };

  useEffect(()=>{

    const apiUrl = `https://v6.exchangerate-api.com/v6/ea10b0cfc8803cf46649805f/latest/${fromCurrency}`
    axios.get(apiUrl).then(response => {
      console.log(response.data);
      
      setExchangeRates(response.data.conversion_rates)
    }).catch(error => {
      console.error("Invalid Input",error);
      
    })

  },[fromCurrency])
  
  useEffect(()=> {
    const conversionRate = exchangeRates[toCurrency]
    if (conversionRate) {
      const converted = amount * conversionRate
      setConvertedAmt(converted.toFixed(2))
    }

  },[exchangeRates,toCurrency,fromCurrency,amount])

  return (
    <div className='bg-gray-200 min-h-screen flex items-center justify-center p-4'>
      <div className='bg-white w-full max-w-3xl p-8 md:p-10 rounded-lg shadow-sm'>
      <img src={logo} width={"60px"} alt="" />
      <h1 className='text-3xl bg-white mb-8 font-bold text-[#333]'>Currency Converter</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white">



        <div className="w-full flex flex-col gap-2 bg-white">
          <label className="text-sm text-[#8B8E98] font-medium bg-white">Amount:</label>
          <input className="w-full h-10 border border-gray-300 rounded-md px-3 focus:border-b-slate-700 outline-none " type="number" name="amount" value={amount} onChange={handleChange}/>
        </div>

        <div className="w-full flex flex-col gap-2 bg-white">
          <label className="text-sm text-[#8B8E98] font-medium bg-white">From Currency</label>
          <select className="w-full h-10 border border-gray-300 rounded-md px-3 focus:border-b-slate-700 outline-none " name="fromCurrency" value={fromCurrency} onChange={handleChange}>
          {
            Object.keys(exchangeRates).map(currency => (
              <option value={currency} key={currency}>{currency}</option>
            ))
          }
          </select>
        </div>

        <div className="w-full flex flex-col gap-2 bg-white">
          <label className="text-sm text-[#8B8E98] font-medium bg-white">To Currency</label>
          <select className="w-full h-10 border border-gray-300 rounded-md px-3 focus:border-b-slate-700 outline-none " name="toCurrency" value={toCurrency} onChange={handleChange}>
            {
              Object.keys(exchangeRates).map(currency => (
                <option value={currency} key={currency}>
                  {currency}
                </option>
              ))
            }
          </select>

        </div>

        <div className="w-fit p-3 rounded-md bg-sky-100">
          <h2 className="flex items-center gap-2 whitespace-nowrap font-bold text-gray-800">Convertible Amount: <b>{convertedAmt}</b></h2>
        </div>
        
      </div>
      </div>
    </div>
  )
}

export default App
