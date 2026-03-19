import { useNavigate } from 'react-router-dom'
import error from './assets/error.gif'
export const Error = () => {
    const navigate = useNavigate();
    return <div className="error">
        <img src={error} alt="error" />
        <button onClick={()=>navigate('/')}>Go Back</button>
    </div>
}