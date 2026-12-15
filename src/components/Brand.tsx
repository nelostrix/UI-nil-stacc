import Link from "next/link";

export default function Brand() {
    return <Link href="/" aria-label="NELO home" className="brand">
        <svg aria-hidden="true" viewBox="0 0 42 42" fill="currentColor">
            <path fillRule="evenodd" d="M36 6C24-2 12 4 7 15L.5 27l6.8-1.8C10 39 14 42 22 38c7-3.5 13-9.8 13.7-15.9 4.3-3.5 5.5-8.1 5.2-12.6C29 15.8 17 19.4 7 22.3l3.2-6.1C15.3 6.1 24.3 3.7 31 7.1l-4.1 7.2L36 6ZM11 24.1c9.8-3 18-6 26-9.8-3 5.1-10.1 8.4-17 9.6 1 2.9 4.2 2.5 6.2-.9l5.7-2.2C30 27.7 23 33 18.4 34.8 14.8 36 13 32.4 11 24.1Z"/>
        </svg>NELO
    </Link>;
}
