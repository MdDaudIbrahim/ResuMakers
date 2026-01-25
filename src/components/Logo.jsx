import { Link } from 'react-router-dom';

export function Logo({ className = "", light = false }) {
    return (
        <Link
            to="/"
            className={`flex items-center gap-2.5 ${className}`}
            title="Return to Homepage"
        >
            <div className="relative w-8 h-8">
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                >
                    {/* Document Shape */}
                    <path
                        d="M6 6C6 3.79086 7.79086 2 10 2H18L26 10V26C26 28.2091 24.2091 30 22 30H10C7.79086 30 6 28.2091 6 26V6Z"
                        fill={light ? "white" : "#2563eb"}
                    />
                    <path
                        d="M26 10H18V2L26 10Z"
                        fill={light ? "rgba(255,255,255,0.2)" : "#1d4ed8"}
                    />
                    {/* R Shape / Spark */}
                    <path
                        d="M13 10H17C18.6569 10 20 11.3431 20 13C20 14.6569 18.6569 16 17 16H13V10Z"
                        fill="white"
                        fillOpacity={light ? "0.9" : "1"}
                    />
                    <path
                        d="M13 16H15.5L18.5 22H15.5L13 17V16Z"
                        fill="white"
                        fillOpacity={light ? "0.9" : "1"}
                    />
                    <rect x="13" y="10" width="2" height="12" fill="white" fillOpacity={light ? "0.9" : "1"} />
                </svg>

                {/* Decorative Spark */}
                <div className="absolute -top-1 -right-1">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill={light ? "#60A5FA" : "#60A5FA"} />
                    </svg>
                </div>
            </div>
            <span className={`text-xl font-serif font-bold tracking-tight ${light ? "text-white" : "text-gray-900"}`}>
                ResuMakers
            </span>
        </Link>
    );
}
