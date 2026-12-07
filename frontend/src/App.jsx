import { useState } from "react"
import axios from 'axios'
import QRCode from 'react-qr-code'
import QRCodeGenerator from 'qrcode'

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

function App() {
  const [url , setUrl] = useState('');
  const [shortUrl , setShortUrl] = useState('');
  const [copied , setCopied ] = useState(false);
  const [qrImage , setQrImage] = useState('')
  const [loading, setLoading] = useState(false);
  
  
  const handelShorten = async ()=>{
    if(!url || loading) return ;
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/shorturl` , {
        originalurl :url
      })
      const newShortUrl = res.data.shortUrl;
      setShortUrl(newShortUrl);
      setCopied(false);

      const qr = await QRCodeGenerator.toDataURL(newShortUrl)
      setQrImage(qr)
    } catch (error) {
      console.log(error)
      window.alert(error.response?.data?.message || 'Something went wrong')
    }finally {
      setLoading(false);
    }
  }
  const handleCopy = ()=>{
    navigator.clipboard.writeText(shortUrl);
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 2000);
  }

  return (
    <div className="app-container">
      <h1 className="app-title"> URL SHORTNER</h1>
      <div className="form-group">
        <input type="text" className="url-input" 
        placeholder="Enter long URL" value={url}
        onChange={(e)=>setUrl(e.target.value)}/>
        <button onClick={handelShorten} className="btn btn-primary" disabled={loading}>
         Shorten
        </button>
      </div >
      {shortUrl && (<div className="result-section">
        <p className="result-label">Your Short link:</p>
        <a href={shortUrl} className="short-link">{shortUrl}</a>
         <button
            onClick={handleCopy}
            className={`btn btn-copy ${
              copied ? "btn-success" : "btn-secondary"
            }`}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <div className="qr-card">
            <p className="qr-title">
              Scan QR Code:
            </p>
            <QRCode value={shortUrl} size={180} />
          </div>
          {qrImage && (
            <a
              className="btn btn-accent btn-download"
              download="qr-code.png"
              href={qrImage}
            >
              Download QR Code
            </a>
          )}
        </div>)}
    </div>
  )
}

export default App
