import { Loader2 } from 'lucide-react'


export const SplashScreen = () => {
    return (
        <div className=' fixed inset-0 z-100 flex flex-col items-center justify-center bg-blue-500/90 text-white'>
            <div className=' mb-8 animate-pulse text-center'>
                <h1 className=' text-4xl font-bold tracking-tighter sm:text-6xl capitalize drop-shadow-2xl'>Benbrook</h1>
                <p className=' mt-2 text-lg tracking-wide drop-shadow-2xl'>August Class </p>
            </div>

            <div className=' relative flex items-center justify-center'>
                <div className=' absolute h-20 w-20 animate-ping rounded-full bg-white/20'></div>
                <Loader2 className=' text-white animate-spin h-12 w-12' />
            </div>
        </div>
    )
}
