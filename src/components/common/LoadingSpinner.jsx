const LoadingSpinner = () => {
    return (
        <div className="flex flex-col justify-center items-center py-12">
            <div className="relative size-15">

                <div className="absolute inset-0 rounded-full border-2 border-white/5"></div>



                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-Accent animate-spin-soft shadow-[0_0_15px_rgba(114,76,249,0.15)]"></div>


                <div className="absolute inset-[40%] bg-[#724CF9] rounded-full blur-[3px] opacity-20"></div>
            </div>
            <span className="mt-4 text-[9px] font-medium tracking-[0.4em] text-white/20 uppercase">
                Loading
            </span>
        </div>
    );
};

export default LoadingSpinner;