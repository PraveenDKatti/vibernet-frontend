import { useNavigate } from 'react-router-dom'

export default function SubscribePrompt({ action, onClose }) {

    const options = {
        'subscribe': {
            title: "Want to subscribe to this channel?",
            label: "Log in to subscribe to this channel."
        },
        'like': {
            title: "Like this video?",
            label: "Log in to make your opinion count."
        },
        'dislike': {
            title: "Don't Like this video?",
            label: "Log in to make your opinion count."
        },
        'comment': {
            title: "Want to join the conversation?",
            label: "Log in to continue"
        },
        'playlist': {
            title: "Want to watch this again later?",
            label: "Log in to add this video to a playlist."
        }
    }

    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()
        navigate('/login')
        onClose()
    }

    return (
        <div className='absolute z-50 left-8 bottom-8 text-center shadow-md bg-white p-4 min-w-50 md:min-w-75 space-y-4 rounded-xl'>
            <h1 className='text-xl font-medium'>{options[action]?.title}</h1>
            <p className='text-gray-500 text-sm'>{options[action]?.label}</p>
            <button onClick={handleLogin} className='w-full bg-black text-white p-3 rounded-full'>Log in</button>
        </div>
    )
}
